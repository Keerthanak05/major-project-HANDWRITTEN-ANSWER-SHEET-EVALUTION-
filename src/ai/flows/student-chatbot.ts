'use server';

/**
 * @fileOverview A chatbot for students to ask questions and get help with their studies.
 *
 * - studentChatbot - A function that handles the chatbot interaction.
 * - StudentChatbotInput - The input type for the studentChatbot function.
 * - StudentChatbotOutput - The return type for the studentChatbot function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const StudentChatbotInputSchema = z.object({
  query: z.string().describe('The student\'s question or query.'),
  context: z.string().optional().describe('The conversation history or context.'),
});
export type StudentChatbotInput = z.infer<typeof StudentChatbotInputSchema>;

const StudentChatbotOutputSchema = z.object({
  response: z.string().describe('The chatbot\'s response to the student.'),
});
export type StudentChatbotOutput = z.infer<typeof StudentChatbotOutputSchema>;

export async function studentChatbot(input: StudentChatbotInput): Promise<StudentChatbotOutput> {
  return studentChatbotFlow(input);
}

const prompt = ai.definePrompt({
  name: 'studentChatbotPrompt',
  input: {schema: StudentChatbotInputSchema},
  output: {schema: StudentChatbotOutputSchema},
  prompt: `You are a friendly and helpful AI tutor for engineering students. Your goal is to assist students with their questions about their studies. Be encouraging and provide clear, concise explanations.

Conversation History:
{{{context}}}

Student's Question:
{{{query}}}

Your Response:
`,
});

const studentChatbotFlow = ai.defineFlow(
  {
    name: 'studentChatbotFlow',
    inputSchema: StudentChatbotInputSchema,
    outputSchema: StudentChatbotOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
