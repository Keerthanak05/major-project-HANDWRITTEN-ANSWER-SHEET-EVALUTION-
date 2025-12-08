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

const RecommendedResourceSchema = z.object({
  title: z.string().describe('The title of the recommended resource.'),
  url: z.string().url().describe('The direct, valid, and publicly accessible URL to the resource.'),
  source: z.string().describe('The source of the resource (e.g., YouTube, Coursera, Wikipedia).'),
});

const StudentChatbotOutputSchema = z.object({
  response: z.string().describe('The chatbot\'s response to the student.'),
  recommendedResources: z.array(RecommendedResourceSchema).optional().describe('A list of recommended learning resources related to the query.'),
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

After providing a direct answer, you MUST find 2-3 relevant, high-quality learning resources.
**Crucially, you must ensure all URLs are valid, publicly accessible, and lead directly to the content.** Do not provide placeholder or invalid links.

For each resource, provide a clear title, a direct URL, and the source (e.g., YouTube, Wikipedia, Coursera).

Conversation History:
{{{context}}}

Student's Question:
{{{query}}}

Your Response & Resources:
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
