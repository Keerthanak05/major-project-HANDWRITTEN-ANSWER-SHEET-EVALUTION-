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
  grade: z.string().describe('The final letter grade assigned to the answer sheet (e.g., A, B+, C-).'),
  reasoning: z.string().describe('A detailed, point-by-point reasoning for the assigned grade, explaining what was correct and what was incorrect.'),
  extractedText: z.string().describe('The full handwritten text extracted from the answer sheet image via OCR.'),
});
export type GradeAnswerSheetOutput = z.infer<typeof GradeAnswerSheetOutputSchema>;

export async function gradeAnswerSheet(input: GradeAnswerSheetInput): Promise<GradeAnswerSheetOutput> {
  return gradeAnswerSheetFlow(input);
}

const prompt = ai.definePrompt({
  name: 'gradeAnswerSheetPrompt',
  input: {schema: GradeAnswerSheetInputSchema},
  output: {schema: GradeAnswerSheetOutputSchema},
  prompt: `You are an AI Grading Assistant for Engineering Exams. Your task is to evaluate a handwritten answer sheet based on a provided question paper and reference material.

Follow these steps precisely:
1.  **Perform OCR:** First, meticulously extract all handwritten text from the provided answer sheet image. The accuracy of this step is critical.
2.  **Analyze Content:** Compare the extracted text answer-by-answer against the provided question paper. Use the reference textbook for context if available.
3.  **Assign Grade:** Based on your analysis, assign a final letter grade (e.g., A, B+, C-).
4.  **Provide Reasoning:** Give a detailed, point-by-point explanation for the grade. Justify why points were awarded or deducted for each question.
5.  **Format Output:** Return a JSON object containing the extracted text, the final grade, and your detailed reasoning.

**Contextual Information:**
*   **Question Paper:** {{{questionPaper}}}
*   **Reference Textbook:** {{{referenceTextbook}}}
*   **Student's Grade Level:** {{{grade}}}

**Student's Submission:**
*   **Answer Sheet Image:** {{media url=answerSheetDataUri}}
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
