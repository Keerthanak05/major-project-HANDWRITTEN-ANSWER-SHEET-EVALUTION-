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
      'A photo of the handwritten answer sheet, as a data URI that must include a MIME type and use Base64 encoding. Expected format: data:<mimetype>;base64,<encoded_data>.'
    ),
  questionPaper: z
    .string()
    .describe('The question paper for the answer sheet.'),
  referenceTextbook: z.string().optional().describe('Optional reference textbook for additional context.'),
  grade: z.string().optional().describe('Optional Grade of the student.'),
});
export type GradeAnswerSheetInput = z.infer<typeof GradeAnswerSheetInputSchema>;

const GradeAnswerSheetOutputSchema = z.object({
  grade: z.string().describe('The grade assigned to the answer sheet.'),
  reasoning: z.string().describe('The reasoning behind the assigned grade.'),
  extractedText: z.string().describe('The extracted handwritten text from the answer sheet image.'),
});
export type GradeAnswerSheetOutput = z.infer<typeof GradeAnswerSheetOutputSchema>;

export async function gradeAnswerSheet(input: GradeAnswerSheetInput): Promise<GradeAnswerSheetOutput> {
  return gradeAnswerSheetFlow(input);
}

const prompt = ai.definePrompt({
  name: 'gradeAnswerSheetPrompt',
  input: {schema: GradeAnswerSheetInputSchema},
  output: {schema: GradeAnswerSheetOutputSchema},
  prompt: `You are an AI assistant that grades student answer sheets based on a provided question paper, optional reference textbook, and student grade.

First, extract all the handwritten text from the provided answer sheet image.
Then, grade the answer sheet based on the question paper and reference textbook (if provided).
Provide a final grade and a detailed reasoning for the assigned grade based on the extracted text.

Question Paper: {{{questionPaper}}}
Reference Textbook: {{{referenceTextbook}}}
Student Grade: {{{grade}}}
Answer Sheet: {{media url=answerSheetDataUri}}

Your response must include the extracted text, the final grade, and the reasoning.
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
