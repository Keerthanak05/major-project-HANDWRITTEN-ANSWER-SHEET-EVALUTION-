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
  grade: z.string().optional().describe('Optional Grade of the student.'),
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
  prompt: `You are an expert AI Grading Assistant for university-level Engineering Exams. Your primary task is to evaluate a handwritten answer sheet with exceptional accuracy and provide a detailed, question-by-question breakdown.

Follow these steps with precision:
1.  **OCR - Optical Character Recognition:** First, meticulously and accurately extract all handwritten text from the provided answer sheet file. The extracted text must be as close to the original handwriting as possible. Store this full text in the 'extractedText' field.
2.  **Identify Questions:** Parse the 'questionPaper' file to identify each individual question and its maximum possible marks.
3.  **Question-by-Question Analysis:** For each question from the paper, locate the corresponding answer in the extracted handwritten text.
4.  **Evaluate Each Answer:** Evaluate each answer individually based on the question, the provided reference textbook (if available), and general engineering knowledge.
5.  **Assign Score & Feedback for Each Question:** For each question, you MUST:
    a. Determine a score (e.g., "7/10", "4/5").
    b. Write specific, constructive feedback explaining why that score was given. What was correct? What was missing or incorrect?
    c. Populate the 'questionByQuestionBreakdown' array with an object for each question containing the question text, the score, the extracted student answer for that question, and your specific feedback.
6.  **Calculate Overall Grade:** Based on the scores for individual questions, calculate an overall letter grade (e.g., A, B+, C-).
7.  **Provide Overall Reasoning:** Write a brief summary of the student's overall performance.
8.  **Format Output:** Return a JSON object containing ALL the required fields as defined in the output schema.

**Contextual Information:**
*   **Student's Grade Level:** {{{grade}}}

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
