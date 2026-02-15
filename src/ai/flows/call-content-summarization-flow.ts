'use server';
/**
 * @fileOverview A Genkit flow that summarizes call content, extracting the caller and main topic.
 *
 * - summarizeCallContent - A function that handles the call content summarization process.
 * - CallContentSummarizationInput - The input type for the summarizeCallContent function.
 * - CallContentSummarizationOutput - The return type for the summarizeCallContent function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CallContentSummarizationInputSchema = z.object({
  callerInfo: z.string().describe('Information about the caller, e.g., name and number.'),
  callContent: z.string().describe('The content of the call (e.g., transcript or details of what was said).'),
});
export type CallContentSummarizationInput = z.infer<typeof CallContentSummarizationInputSchema>;

const CallContentSummarizationOutputSchema = z.object({
  summary: z.string().describe('A short, concise summary of the call, including the caller and the main topic.'),
});
export type CallContentSummarizationOutput = z.infer<typeof CallContentSummarizationOutputSchema>;

export async function summarizeCallContent(input: CallContentSummarizationInput): Promise<CallContentSummarizationOutput> {
  return callContentSummarizationFlow(input);
}

const summarizeCallContentPrompt = ai.definePrompt({
  name: 'summarizeCallContentPrompt',
  input: {schema: CallContentSummarizationInputSchema},
  output: {schema: CallContentSummarizationOutputSchema},
  prompt: `You are an AI assistant designed to summarize call content. Provide a short, concise summary of the call, indicating the caller and the main topic. Do not include any extraneous information.

Caller: {{{callerInfo}}}
Call Content: {{{callContent}}}`,
});

const callContentSummarizationFlow = ai.defineFlow(
  {
    name: 'callContentSummarizationFlow',
    inputSchema: CallContentSummarizationInputSchema,
    outputSchema: CallContentSummarizationOutputSchema,
  },
  async input => {
    const {output} = await summarizeCallContentPrompt(input);
    return output!;
  }
);
