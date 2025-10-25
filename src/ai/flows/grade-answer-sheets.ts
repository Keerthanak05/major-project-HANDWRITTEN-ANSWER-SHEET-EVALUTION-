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
  prompt: `You are an expert AI Grading Assistant for university-level Engineering Exams. Your primary task is to evaluate a handwritten answer sheet with exceptional accuracy.

Follow these steps with precision:
1.  **OCR - Optical Character Recognition:** This is the most critical step. Your first priority is to meticulously and accurately extract all handwritten text from the provided answer sheet image. Pay close attention to engineering formulas, symbols, and complex terminology. The extracted text must be as close to the original handwriting as possible.
2.  **Content Analysis:** Once the text is extracted, compare each answer against the questions in the provided question paper. Use the reference textbook for context, formulas, and theoretical validation if it's available.
3.  **Assign Grade:** Based on your analysis, assign a final, precise letter grade (e.g., A, B+, C-). The grade should reflect a fair evaluation of the student's knowledge.
4.  **Provide Detailed Reasoning:** Justify the assigned grade with a comprehensive, point-by-point explanation. For each question, explain what was correct, what was incorrect, and why points were awarded or deducted.
5.  **Format Output:** Return a JSON object containing ONLY the three required fields: 'extractedText', 'grade', and 'reasoning'.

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
