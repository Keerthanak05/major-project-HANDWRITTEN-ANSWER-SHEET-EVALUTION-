import { config } from 'dotenv';
config();

import '@/ai/flows/grade-answer-sheets.ts';
import '@/ai/flows/upload-reference-material.ts';
import '@/ai/flows/student-chatbot.ts';
