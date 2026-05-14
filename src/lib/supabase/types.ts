export type Image = {
  id: string;
  user_id: string;
  title: string;
  description: string | null;
  url: string;
  thumbnail_url: string | null;
  width: number | null;
  height: number | null;
  size: number | null;
  tags: string[] | null;
  album_id: string | null;
  created_at: string;
  updated_at: string;
};

export type Album = {
  id: string;
  user_id: string;
  name: string;
  description: string | null;
  cover_image_url: string | null;
  created_at: string;
  updated_at: string;
};

export type Tag = {
  id: string;
  name: string;
};

export type ImageTag = {
  image_id: string;
  tag_id: string;
};

export type User = {
  id: string;
  email: string;
  name: string | null;
  avatar_url: string | null;
  created_at: string;
  updated_at: string;
};