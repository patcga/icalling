import { config } from 'dotenv';
config();

import '@/ai/flows/call-content-summarization-flow.ts';
import '@/ai/flows/ai-auto-response-generation-flow.ts';
import '@/ai/flows/dynamic-ai-tone-adjustment-flow.ts';