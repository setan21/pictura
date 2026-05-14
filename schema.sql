-- Create images table
create table images (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  description text,
  url text not null,
  thumbnail_url text,
  width integer,
  height integer,
  size integer,
  tags text[],
  album_id uuid references albums(id),
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

-- Create albums table
create table albums (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  description text,
  cover_image_url text,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

-- Create tags table
create table tags (
  id uuid primary key default gen_random_uuid(),
  name text not null unique
);

-- Create junction table for image_tags
create table image_tags (
  image_id uuid not null references images(id) on delete cascade,
  tag_id uuid not null references tags(id) on delete cascade,
  primary key (image_id, tag_id)
);

-- Enable RLS
alter table images enable row level security;
alter table albums enable row level security;
alter table tags enable row level security;
alter table image_tags enable row level security;

-- RLS Policies
create policy "Users can view their own images" on images
  for select using (auth.uid() = user_id);

create policy "Users can insert their own images" on images
  for insert with check (auth.uid() = user_id);

create policy "Users can update their own images" on images
  for update using (auth.uid() = user_id);

create policy "Users can delete their own images" on images
  for delete using (auth.uid() = user_id);

create policy "Users can view their own albums" on albums
  for select using (auth.uid() = user_id);

create policy "Users can insert their own albums" on albums
  for insert with check (auth.uid() = user_id);

create policy "Users can update their own albums" on albums
  for update using (auth.uid() = user_id);

create policy "Users can delete their own albums" on albums
  for delete using (auth.uid() = user_id);

create policy "Users can view public tags" on tags
  for select using (true);

create policy "Authenticated users can insert tags" on tags
  for insert with check (true);

create policy "Authenticated users can update tags" on tags
  for update using (true);

create policy "Authenticated users can delete tags" on tags
  for delete using (true);

create policy "Users can manage their own image_tags" on image_tags
  using (exists (
    select 1 from images where images.id = image_tags.image_id and images.user_id = auth.uid()
  ));