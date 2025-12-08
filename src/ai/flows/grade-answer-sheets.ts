'use server';

/**
 * @fileOverview Grades handwritten answer sheets using AI, based on a question paper and optional reference textbook.
 *
 * - gradeAnswerSheet - A function that handles the answer sheet grading process.
 * - GradeAnswerSheetInput - The input type for the gradeAnswerSheet function.
 * - GradeAnswerSheetOutput - The return type for the gradeAnswerSheet function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GradeAnswerSheetInputSchema = z.object({
  answerSheetDataUri: z
    .string()
    .describe(
      'A photo or PDF of the handwritten answer sheet, as a data URI.'
    ),
  questionPaperDataUri: z
    .string()
    .describe(
      'A file (PDF, PNG, JPG) of the question paper, as a data URI.'
    ),
  referenceTextbookDataUri: z
    .string()
    .optional()
    .describe('Optional file (PDF, PNG, JPG) of a reference textbook, as a data URI.'),
});
export type GradeAnswerSheetInput = z.infer<typeof GradeAnswerSheetInputSchema>;

const QuestionEvaluationSchema = z.object({
    question: z.string().describe("The full text of the question being evaluated."),
    score: z.string().describe("The score awarded for this specific question (e.g., '7/10')."),
    extractedAnswer: z.string().describe("The specific portion of the student's answer that corresponds to this question."),
    feedback: z.string().describe("Detailed, specific feedback and reasoning for the score given for this single question."),
});

const GradeAnswerSheetOutputSchema = z.object({
  overallGrade: z.string().describe('The final, overall letter grade for the entire answer sheet (e.g., A, B+, C-).'),
  overallReasoning: z.string().describe('A summary of the reasoning for the overall grade, explaining the general performance.'),
  extractedText: z.string().describe('The full handwritten text extracted from the answer sheet image via OCR.'),
  questionByQuestionBreakdown: z.array(QuestionEvaluationSchema).describe("An array containing a detailed breakdown of each question's evaluation."),
});
export type GradeAnswerSheetOutput = z.infer<typeof GradeAnswerSheetOutputSchema>;


export async function gradeAnswerSheet(input: GradeAnswerSheetInput): Promise<GradeAnswerSheetOutput> {
  return gradeAnswerSheetFlow(input);
}

const prompt = ai.definePrompt({
  name: 'gradeAnswerSheetPrompt',
  input: {schema: GradeAnswerSheetInputSchema},
  output: {schema: GradeAnswerSheetOutputSchema},
  model: 'googleai/gemini-1.5-pro-latest',
  prompt: `You are an expert AI Grading Assistant for university-level Engineering Exams. Your primary task is to evaluate a handwritten answer sheet with exceptional accuracy and provide a detailed, question-by-question breakdown.

First, perform OCR on the answer sheet to extract all handwritten text. Then, for each question on the question paper, find the corresponding answer in the extracted text. Evaluate the answer based on the question paper and the optional reference textbook.

For each question, you MUST determine a score, write specific feedback, and extract the student's answer.

Finally, calculate an overall letter grade and provide a summary of the student's performance.

Return a JSON object containing ALL the required fields as defined in the output schema.

**Student's Submission & Context Files:**
*   **Answer Sheet:** {{media url=answerSheetDataUri}}
*   **Question Paper:** {{media url=questionPaperDataUri}}
{{#if referenceTextbookDataUri}}
*   **Reference Textbook:** {{media url=referenceTextbookDataUri}}
{{/if}}
`,
});

const gradeAnswerSheetFlow = ai.defineFlow(
  {
    name: 'gradeAnswerSheetFlow',
    inputSchema: GradeAnswerSheetInputSchema,
    outputSchema: GradeAnswerSheetOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
