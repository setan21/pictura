'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Folder, Image as ImageIcon, MoreVertical } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';

export default function AlbumsPage() {
  const [albums, setAlbums] = useState([
    {
      id: '1',
      name: 'Vacation 2024',
      description: 'Photos from my summer vacation',
      imageCount: 24,
      coverImage: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w-400',
      created: '2024-01-15'
    },
    {
      id: '2',
      name: 'Nature',
      description: 'Beautiful nature shots',
      imageCount: 18,
      coverImage: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w-400',
      created: '2024-01-14'
    },
    {
      id: '3',
      name: 'City Life',
      description: 'Urban photography collection',
      imageCount: 32,
      coverImage: 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w-400',
      created: '2024-01-13'
    },
    {
      id: '4',
      name: 'Portraits',
      description: 'People and portraits',
      imageCount: 15,
      coverImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w-400',
      created: '2024-01-12'
    },
    {
      id: '5',
      name: 'Abstract',
      description: 'Creative abstract images',
      imageCount: 21,
      coverImage: 'https://images.unsplash.com/photo-1543857778-c4a1a569e388?w-400',
      created: '2024-01-11'
    },
    {
      id: '6',
      name: 'Architecture',
      description: 'Modern and classic buildings',
      imageCount: 28,
      coverImage: 'https://images.unsplash.com/photo-1487958449943-2429e8be8625?w-400',
      created: '2024-01-10'
    }
  ]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Albums</h1>
          <p className="text-muted-foreground">Organize your images into collections</p>
        </div>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          New Album
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {albums.map((album, index) => (
          <motion.div
            key={album.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className="group overflow-hidden transition-all hover:shadow-xl">
              <div className="relative aspect-video overflow-hidden">
                <div 
                  className="h-full w-full bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                  style={{ backgroundImage: `url(${album.coverImage})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-xl font-bold text-white">{album.name}</h3>
                  <p className="text-sm text-white/80">{album.description}</p>
                </div>
              </div>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <ImageIcon className="h-4 w-4" />
                    <span>{album.imageCount} images</span>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {album.created}
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}