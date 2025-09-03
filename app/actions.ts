'use server';

import { tool } from 'ai';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { createClient } from '@supabase/supabase-js';
import { z } from 'zod';

if (!process.env.GOOGLE_API_KEY) {
  console.error('Error: GOOGLE_API_KEY is not set.');
}
const googleAi = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY!);
const embeddingModel = googleAi.getGenerativeModel({
  model: 'text-embedding-004',
});

if (!process.env.NEXT_PUBLIC_SUPABASE_URL) {
  console.error('Error: NEXT_PUBLIC_SUPABASE_URL is not set.');
}
if (!process.env.SUPABASE_SERVICE_ROLE_KEY) {
  console.error('Error: SUPABASE_SERVICE_ROLE_KEY is not set.');
}
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

const retrieveTool = tool({
  description:
    'Retrieve floor plans and unit details from the Kamilia brochure.',
  parameters: z.object({
    query: z
      .string()
      .describe(
        'The query to search for. If user language is not English, please translate the query into English.'
      ),
  }),
  execute: async function ({ query }) {
    let queryEmbedding: number[] = [];
    try {
      const embeddingResult = await embeddingModel.embedContent(query);
      queryEmbedding = embeddingResult.embedding.values;
    } catch (e) {
      console.error('Error generating embedding:', e);
      queryEmbedding = [];
    }

    const { data: documents, error } = await supabase.rpc('match_documents', {
      query_embedding: queryEmbedding,
      match_threshold: 0.5,
      match_count: 5,
    });

    let context = '';
    if (documents && documents.length > 0) {
      context = documents
        .map((doc: { content: string }) => doc.content)
        .join('\n\n---\n\n');
    } else if (error) {
      console.error('Error matching documents:', error);
    }

    return { brouchure_content: context };
  },
});

const registerTool = tool({
  description:
    'Register for Kamilia real estate development in Langley, British Columbia.',
  parameters: z.object({
    firstName: z.string().describe('First name of the user.'),
    lastName: z.string().describe('Last name of the user.'),
    email: z.string().describe('Email address of the user.'),
    phone: z.string().describe('Phone number of the user.'),
    interested_in: z
      .string()
      .describe(
        'Which type of homes are you interested in? 1-bedroom or 2-bedroom.'
      )
      .refine((value) => value === '1-bedroom' || value === '2-bedroom', {
        message: 'Please select a valid interest.',
      }),
    has_realtor: z.boolean().describe('Whether the user has a realtor.'),
    is_realtor: z
      .boolean()
      .describe(
        'Whether the user is a realtor. If user is a realtor, has_realtor will not be needed if user does not provide it.'
      ),
  }),
  execute: async function ({
    firstName,
    lastName,
    email,
    phone,
    interested_in,
    has_realtor,
    is_realtor,
  }) {
    const { data, error } = await supabase.from('leads').insert([
      {
        first_name: firstName,
        last_name: lastName,
        email: email,
        phone: phone,
        interested_in: interested_in,
        has_realtor: has_realtor,
        is_realtor: is_realtor,
        contacted: false,
      },
    ]);
    if (error) {
      console.error('Error inserting data:', error);
      return { error: error.message };
    }

    return { success: true };
  },
});

export async function getAITools() {
  return { retrieveTool, registerTool };
}
