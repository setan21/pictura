import { z } from 'zod';

export const ImageSchema = z.object({
  id: z.string().uuid(),
  user_id: z.string().uuid(),
  title: z.string(),
  description: z.string().nullable(),
  url: z.string(),
  thumbnail_url: z.string().nullable(),
  width: z.number().nullable(),
  height: z.number().nullable(),
  size: z.number().nullable(),
  tags: z.array(z.string()).nullable(),
  album_id: z.string().uuid().nullable(),
  created_at: z.string(),
  updated_at: z.string(),
});

export const AlbumSchema = z.object({
  id: z.string().uuid(),
  user_id: z.string().uuid(),
  name: z.string(),
  description: z.string().nullable(),
  cover_image_url: z.string().nullable(),
  created_at: z.string(),
  updated_at: z.string(),
});

export const TagSchema = z.object({
  id: z.string().uuid(),
  name: z.string(),
});

export const ImageTagSchema = z.object({
  image_id: z.string().uuid(),
  tag_id: z.string().uuid(),
});

export const UserSchema = z.object({
  id: z.string().uuid(),
  email: z.string(),
  name: z.string().nullable(),
  avatar_url: z.string().nullable(),
  created_at: z.string(),
  updated_at: z.string(),
});