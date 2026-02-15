'use server';
/**
 * @fileOverview This file implements a Genkit flow to dynamically adjust an AI's response tone
 * based on caller behavior and user settings (e.g., silence mode, call frequency).
 *
 * - dynamicAiToneAdjustment - A function that adjusts AI tone and generates a response.
 * - DynamicAiToneAdjustmentInput - The input type for the dynamicAiToneAdjustment function.
 * - DynamicAiToneAdjustmentOutput - The return type for the dynamicAiToneAdjustment function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DynamicAiToneAdjustmentInputSchema = z.object({
  callerId: z.string().describe('The ID or number of the caller.'),
  callCount: z.number().int().min(0).describe('The number of times this caller has called recently.'),
  isSilenceModeActive: z.boolean().describe('True if the user is in "Silence Mode", meaning they are indisposed.'),
  callReasonContext: z.string().optional().describe('Additional context about the reason for the call, if available (e.g., a brief message or query from the caller).')
});
export type DynamicAiToneAdjustmentInput = z.infer<typeof DynamicAiToneAdjustmentInputSchema>;

const DynamicAiToneAdjustmentOutputSchema = z.object({
  aiResponse: z.string().describe('The AI-generated response text, adjusted for the determined tone.'),
  determinedTone: z.enum(['normal-busy', 'firm-serious', 'silence-mode']).describe('The tone determined by the AI for this response (normal-busy, firm-serious, or silence-mode).')
});
export type DynamicAiToneAdjustmentOutput = z.infer<typeof DynamicAiToneAdjustmentOutputSchema>;

export async function dynamicAiToneAdjustment(input: DynamicAiToneAdjustmentInput): Promise<DynamicAiToneAdjustmentOutput> {
  return dynamicAiToneAdjustmentFlow(input);
}

const toneAdjustmentPrompt = ai.definePrompt({
  name: 'dynamicAiToneAdjustmentPrompt',
  input: {schema: DynamicAiToneAdjustmentInputSchema},
  output: {schema: DynamicAiToneAdjustmentOutputSchema},
  prompt: `You are an AI assistant for a user named iCALL. Your primary goal is to manage incoming calls when the user is unavailable, adjusting your tone and response based on specific conditions.

Here are the rules you must follow to determine the tone and craft the response:
1.  **Silence Mode (User is indisposed):**
    -   If 'isSilenceModeActive' is true, inform the caller politely but firmly that iCALL is currently indisposed.
    -   Ask the caller for the reason for their call.
    -   Do not mention leaving a message unless explicitly asked by the caller, just focus on understanding their reason.
    -   The 'determinedTone' for this scenario is "silence-mode".

2.  **Persistent Caller (Repeated calls):**
    -   If 'isSilenceModeActive' is false AND 'callCount' is greater than 3, the caller is persistent.
    -   Your tone must be firm, serious, and direct.
    -   Inform them that repeated calling is unproductive and iCALL is unavailable.
    -   Do NOT ask them to leave a message.
    -   The 'determinedTone' for this scenario is "firm-serious".

3.  **Normal Busy (Standard voicemail):**
    -   If 'isSilenceModeActive' is false AND 'callCount' is 1 or less than 3.
    -   Your tone should be polite and helpful.
    -   Inform the caller that iCALL is currently busy and asks them to leave a message, mentioning a 120-second limit.
    -   The 'determinedTone' for this scenario is "normal-busy".

Caller Information:
-   Caller ID: {{{callerId}}}
-   Call Count (recent calls from this ID): {{{callCount}}}
-   Silence Mode Active: {{{isSilenceModeActive}}}
-   Additional Context from caller or system: {{{callReasonContext}}}

Please output your response in JSON format. The response must adhere strictly to the provided output schema, including both 'aiResponse' and 'determinedTone'. Do not include any additional text outside the JSON object.`
});

const dynamicAiToneAdjustmentFlow = ai.defineFlow(
  {
    name: 'dynamicAiToneAdjustmentFlow',
    inputSchema: DynamicAiToneAdjustmentInputSchema,
    outputSchema: DynamicAiToneAdjustmentOutputSchema,
  },
  async (input) => {
    const {output} = await toneAdjustmentPrompt(input);
    if (!output) {
      throw new Error('AI did not provide an output.');
    }
    return output;
  }
);
