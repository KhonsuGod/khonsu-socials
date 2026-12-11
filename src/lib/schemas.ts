import { z } from "zod";

export const socialLinkSchema = z.object({
  label: z.string().min(1).max(60),
  href: z.string().url(),
  visibility: z.enum(["visible", "hidden"]).default("visible"),
});

export const projectSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  title: z.string().min(1).max(80),
  description: z.string().max(200).default(""),
  category: z.string().max(40),
  stack: z.array(z.string().max(30)).max(8).default([]),
  cover: z.string().regex(/^\/projects\/[a-z0-9-]+\.webp$/),
  coverWidth: z.number().int().positive(),
  coverHeight: z.number().int().positive(),
  repoUrl: z.string().url(),
  liveUrl: z.string().url().optional(),
  status: z.enum(["published", "unpublished"]).default("published"),
});

export const profileSchema = z.object({
  username: z.string().regex(/^[a-z0-9-]{1,32}$/),
  displayName: z.string().min(1).max(60),
  biography: z.string().max(280).default(""),
  location: z.string().max(60).default(""),
  links: z.array(socialLinkSchema).max(20).default([]),
  projects: z.array(projectSchema).max(24).default([]),
});

export type SocialLink = z.infer<typeof socialLinkSchema>;
export type Project = z.infer<typeof projectSchema>;
export type Profile = z.infer<typeof profileSchema>;
