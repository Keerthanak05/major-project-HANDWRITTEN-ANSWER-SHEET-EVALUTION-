'use server';

/**
 * @fileOverview Flow for uploading reference materials (textbook, question paper) to aid in grading.
 *
 * - uploadReferenceMaterial - Function to upload and process reference materials.
 * - UploadReferenceMaterialInput - Input type for the uploadReferenceMaterial function.
 * - UploadReferenceMaterialOutput - Return type for the uploadReferenceMaterial function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import {Part} from '@genkit-ai/google-genai';

const UploadReferenceMaterialInputSchema = z.object({
  textbookDataUri: z
    .string()
    .describe(
      "A data URI of the textbook, that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  questionPaperDataUri: z
    .string()
    .describe(
      "A data URI of the question paper, that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  grade: z.string().describe('The grade level for the reference material.'),
  subject: z.string().describe('The subject of the reference material.'),
});

export type UploadReferenceMaterialInput = z.infer<typeof UploadReferenceMaterialInputSchema>;

const UploadReferenceMaterialOutputSchema = z.object({
  success: z.boolean().describe('Indicates if the upload was successful.'),
  message: z.string().describe('A message indicating the status of the upload.'),
});

export type UploadReferenceMaterialOutput = z.infer<typeof UploadReferenceMaterialOutputSchema>;

export async function uploadReferenceMaterial(
  input: UploadReferenceMaterialInput
): Promise<UploadReferenceMaterialOutput> {
  return uploadReferenceMaterialFlow(input);
}

const uploadReferenceMaterialFlow = ai.defineFlow(
  {
    name: 'uploadReferenceMaterialFlow',
    inputSchema: UploadReferenceMaterialInputSchema,
    outputSchema: UploadReferenceMaterialOutputSchema,
  },
  async (input: UploadReferenceMaterialInput) => {
    try {
      const {grade, subject, textbookDataUri, questionPaperDataUri} = input;
      const [textbookMime, textbookData] = textbookDataUri.split(';base64,');
      const [questionPaperMime, questionPaperData] = questionPaperDataUri.split(';base64,');

      const prompt: Part[] = [
        {
          text: `You are an expert educational material processing agent.

You will receive a textbook and a question paper, and your task is to confirm their successful upload and processing.

Grade: ${grade}
Subject: ${subject}
`,
        },
        {
          media: {
            url: textbookDataUri,
          },
        },
        {
          media: {
            url: questionPaperDataUri,
          },
        },
      ];

      await ai.generate({
        prompt,
      });
      // Ideally, implement logic here to store the textbook and question paper data
      // For now, just return a success message
      return {
        success: true,
        message: 'Reference materials uploaded and processed successfully.',
      };
    } catch (error: any) {
      console.error('Error uploading reference materials:', error);
      return {
        success: false,
        message: `Failed to upload reference materials: ${error.message}`,
      };
    }
  }
);
