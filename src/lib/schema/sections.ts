import { z } from 'zod';
import { dateSchema, difficultySchema, stringListSchema } from './common';
import { RESOURCE_TYPES } from './constants';

export { RESOURCE_TYPES } from './constants';

/** Front-matter shared by roadmaps, mind maps and resources: one title plus the admin date. */
const titledFrontmatterSchema = z.object({
  title: z.string().trim().min(1),
  updated: dateSchema.optional(),
});

export const roadmapFrontmatterSchema = titledFrontmatterSchema;
export const mindMapFrontmatterSchema = titledFrontmatterSchema;
export const resourcesFrontmatterSchema = titledFrontmatterSchema;

export const cheatSheetFrontmatterSchema = titledFrontmatterSchema.extend({
  description: z.string().trim().optional(),
});

export const questionFrontmatterSchema = z.object({
  question: z.string().trim().min(1),
  difficulty: difficultySchema,
  companies: stringListSchema,
  tags: stringListSchema,
  updated: dateSchema.optional(),
});

/** A Learning Directory topic: the term, what it is in one line, and links to read more. */
export const directoryFrontmatterSchema = z.object({
  title: z.string().trim().min(1),
  summary: z.string().trim().min(1, 'summary is required: say what the topic is in one line'),
  resources: z
    .array(
      z.object({
        title: z.string().trim().min(1),
        url: z.url({ protocol: /^https?$/, message: 'must be an http(s) URL' }),
      }),
    )
    .default([]),
  updated: dateSchema.optional(),
});
export type DirectoryResource = { title: string; url: string };

export const resourceLinkSchema = z.object({
  title: z.string().trim().min(1),
  url: z.url({ protocol: /^https?$/, message: 'must be an http(s) URL' }),
  type: z.enum(RESOURCE_TYPES),
  note: z.string().trim().default(''),
});
export type ResourceLink = z.infer<typeof resourceLinkSchema>;
