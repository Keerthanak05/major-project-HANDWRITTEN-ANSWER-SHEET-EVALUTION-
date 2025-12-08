'use server';

/**
 * @fileOverview Generates a multiple-choice quiz on a given topic for a student.
 *
 * - generateQuiz - A function that creates a quiz.
 * - GenerateQuizInput - The input type for the generateQuiz function.
 * - GenerateQuizOutput - The return type for the generateQuiz function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

export const GenerateQuizInputSchema = z.object({
  topic: z.string().describe('The topic for the quiz (e.g., "Quantum Computing", "Thermodynamics").'),
  numQuestions: z.number().min(1).max(10).default(5).describe('The number of questions to generate.'),
  studentGrade: z.string().optional().describe('The student\'s current grade or year to tailor difficulty (e.g., "Year 2", "Grade 11").'),
});
export type GenerateQuizInput = z.infer<typeof GenerateQuizInputSchema>;

const QuizQuestionSchema = z.object({
  question: z.string().describe('The text of the quiz question.'),
  options: z.array(z.string()).describe('An array of 4 multiple-choice options.'),
  correctAnswer: z.string().describe('The correct answer from the options array.'),
  explanation: z.string().describe('A brief explanation of why the answer is correct.'),
});

export const GenerateQuizOutputSchema = z.object({
  questions: z.array(QuizQuestionSchema),
});
export type GenerateQuizOutput = z.infer<typeof GenerateQuizOutputSchema>;

export async function generateQuiz(input: GenerateQuizInput): Promise<GenerateQuizOutput> {
  return generateQuizFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateQuizPrompt',
  input: {schema: GenerateQuizInputSchema},
  output: {schema: GenerateQuizOutputSchema},
  prompt: `You are an AI Quiz Generator for Engineering students. Your task is to create a multiple-choice quiz on a specific topic.

Generate a quiz with {{{numQuestions}}} questions about the topic: {{{topic}}}.

If provided, tailor the difficulty for a student in: {{{studentGrade}}}.

For each question, you MUST:
1.  Provide 4 distinct multiple-choice options.
2.  Clearly identify the single correct answer.
3.  Provide a concise but clear explanation for why the answer is correct.

Return the final quiz as a JSON object matching the defined output schema.
`,
});

const generateQuizFlow = ai.defineFlow(
  {
    name: 'generateQuizFlow',
    inputSchema: GenerateQuizInputSchema,
    outputSchema: GenerateQuizOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    return output!;
  }
);
