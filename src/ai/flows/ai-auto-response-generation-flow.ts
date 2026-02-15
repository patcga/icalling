'use server';
/**
 * @fileOverview This file implements a Genkit flow for generating automated AI responses to incoming calls
 * based on predefined user settings and caller behavior, converting the text response into spoken audio.
 *
 * - aiAutoResponseGeneration - A function that handles the AI auto-response generation process.
 * - AiAutoResponseGenerationInput - The input type for the aiAutoResponseGeneration function.
 * - AiAutoResponseGenerationOutput - The return type for the aiAutoResponseGeneration function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import wav from 'wav';
import { Buffer } from 'buffer';

const AiAutoResponseGenerationInputSchema = z.object({
  mode: z.enum(['normalBusy', 'persistentCaller', 'silenceMode']).describe(
    "The operational mode for the AI response. 'normalBusy' for standard unavailability, 'persistentCaller' for repeated calls, 'silenceMode' when the user is simply indisposed."
  ),
  callerName: z.string().optional().describe('The name of the caller, if available.'),
  callCountInHour: z.number().optional().describe(
    'The number of times the caller has called within the last hour, relevant for persistentCaller mode.'
  ),
});
export type AiAutoResponseGenerationInput = z.infer<typeof AiAutoResponseGenerationInputSchema>;

const AiAutoResponseGenerationOutputSchema = z.object({
  media: z.string().describe(
    "The AI's spoken response as a base64-encoded WAV audio data URI. Expected format: 'data:audio/wav;base64,<encoded_data>'."
  ),
});
export type AiAutoResponseGenerationOutput = z.infer<typeof AiAutoResponseGenerationOutputSchema>;

export async function aiAutoResponseGeneration(
  input: AiAutoResponseGenerationInput
): Promise<AiAutoResponseGenerationOutput> {
  return aiAutoResponseGenerationFlow(input);
}

const aiAutoResponseGenerationFlow = ai.defineFlow(
  {
    name: 'aiAutoResponseGenerationFlow',
    inputSchema: AiAutoResponseGenerationInputSchema,
    outputSchema: AiAutoResponseGenerationOutputSchema,
  },
  async (input) => {
    let textPrompt = '';
    const callerIdentifier = input.callerName || 'caller';

    switch (input.mode) {
      case 'normalBusy':
        textPrompt = `You are an AI assistant responding to an incoming call. The user is currently unavailable. Respond politely, informing the caller that the user is unavailable and asking them to leave a message. Keep the tone helpful and concise.

Generate only the spoken response, nothing else.\n\nHello ${callerIdentifier}. I'm currently unavailable. Please leave a message after the tone.`;
        break;
      case 'persistentCaller':
        textPrompt = `You are an AI assistant responding to a persistent caller. The user is currently unavailable. Your tone should be firm and serious. Inform the caller that repeated calling is unproductive as the user is unavailable, and that continued calls will not change this. Keep the message direct and clear.

Generate only the spoken response, nothing else.\n\nHello ${callerIdentifier}. You have called multiple times in a short period. I am currently unavailable, and repeated calling will not change that. Please understand and try again later.`;
        break;
      case 'silenceMode':
        textPrompt = `You are an AI assistant responding to an incoming call in silence mode. The user is currently indisposed. Respond politely, informing the caller of the user's unavailability and asking for the reason for their call. Keep the tone helpful and inquisitive.

Generate only the spoken response, nothing else.\n\nHello ${callerIdentifier}. The person you are trying to reach is currently indisposed. Please state the reason for your call.`;
        break;
      default:
        throw new Error(`Unsupported mode: ${input.mode}`);
    }

    // Generate text response using the dynamic prompt
    const { output: textResponseOutput } = await ai.generate({
      model: ai.model('gemini-2.5-flash'), // Using a text generation model
      prompt: textPrompt,
      config: {
        maxOutputTokens: 200, // Limit the response length
      },
    });

    if (!textResponseOutput || !textResponseOutput.text) {
      throw new Error('Failed to generate text response.');
    }
    const responseText = textResponseOutput.text;

    // Generate audio from the text response using TTS model
    const { media } = await ai.generate({
      model: ai.model('gemini-2.5-flash-preview-tts'),
      config: {
        responseModalities: ['AUDIO'],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: 'Algenib' }, // Using a default voice
          },
        },
      },
      prompt: responseText,
    });

    if (!media) {
      throw new Error('No audio media returned from TTS.');
    }

    const audioBuffer = Buffer.from(
      media.url.substring(media.url.indexOf(',') + 1),
      'base64'
    );

    const wavBase64 = await toWav(audioBuffer);

    return { media: 'data:audio/wav;base64,' + wavBase64 };
  }
);

/**
 * Converts PCM audio data to WAV format.
 *
 * @param pcmData The raw PCM audio data as a Buffer.
 * @param channels The number of audio channels (default: 1).
 * @param rate The sample rate in Hz (default: 24000).
 * @param sampleWidth The sample width in bytes (default: 2).
 * @returns A Promise that resolves with the base64-encoded WAV audio string.
 */
async function toWav(
  pcmData: Buffer,
  channels = 1,
  rate = 24000,
  sampleWidth = 2
): Promise<string> {
  return new Promise((resolve, reject) => {
    const writer = new wav.Writer({
      channels,
      sampleRate: rate,
      bitDepth: sampleWidth * 8,
    });

    const bufs: any[] = [];
    writer.on('error', reject);
    writer.on('data', function (d) {
      bufs.push(d);
    });
    writer.on('end', function () {
      resolve(Buffer.concat(bufs).toString('base64'));
    });

    writer.write(pcmData);
    writer.end();
  });
}
