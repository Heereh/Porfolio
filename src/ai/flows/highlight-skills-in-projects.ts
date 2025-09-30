'use server';
/**
 * @fileOverview This file defines a Genkit flow that highlights skills in project descriptions.
 *
 * - highlightSkills - A function that takes a project description and returns the description with skills highlighted.
 * - HighlightSkillsInput - The input type for the highlightSkills function.
 * - HighlightSkillsOutput - The return type for the highlightSkills function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const HighlightSkillsInputSchema = z.object({
  projectDescription: z
    .string()
    .describe('The description of the project to highlight skills in.'),
});
export type HighlightSkillsInput = z.infer<typeof HighlightSkillsInputSchema>;

const HighlightSkillsOutputSchema = z.object({
  highlightedDescription: z
    .string()
    .describe('The project description with skills highlighted.'),
});
export type HighlightSkillsOutput = z.infer<typeof HighlightSkillsOutputSchema>;

export async function highlightSkills(input: HighlightSkillsInput): Promise<HighlightSkillsOutput> {
  return highlightSkillsFlow(input);
}

const highlightSkillsPrompt = ai.definePrompt({
  name: 'highlightSkillsPrompt',
  input: {schema: HighlightSkillsInputSchema},
  output: {schema: HighlightSkillsOutputSchema},
  prompt: `You are an AI assistant helping recruiters quickly identify key skills in project descriptions.

  Given the following project description, highlight the technologies and skills mentioned by wrapping them in double square brackets (e.g., [[React]], [[JavaScript]]):

  Project Description: {{{projectDescription}}}

  Return the modified project description with skills highlighted.
`,
});

const highlightSkillsFlow = ai.defineFlow(
  {
    name: 'highlightSkillsFlow',
    inputSchema: HighlightSkillsInputSchema,
    outputSchema: HighlightSkillsOutputSchema,
  },
  async input => {
    const {output} = await highlightSkillsPrompt(input);
    return output!;
  }
);
