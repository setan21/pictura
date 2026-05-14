'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Image as ImageIcon, Calendar, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import Image from 'next/image';

export default function FavoritesPage() {
  const [favorites, setFavorites] = useState([
    {
      id: '1',
      title: 'Mountain Sunset',
      description: 'Beautiful sunset over the mountains',
      url: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800',
      tags: ['nature', 'mountain', 'sunset'],
      size: '2.4 MB',
      created_at: '2024-01-15T10:30:00Z',
      isFavorite: true
    },
    {
      id: '2',
      title: 'City Lights',
      description: 'Night view of the city skyline',
      url: 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=800',
      tags: ['city', 'night', 'urban'],
      size: '1.8 MB',
      created_at: '2024-01-14T08:20:00Z',
      isFavorite: true
    },
    {
      id: '3',
      title: 'Desert Dunes',
      description: 'Golden sand dunes at sunset',
      url: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800',
      tags: ['desert', 'sand', 'sunset'],
      size: '2.2 MB',
      created_at: '2024-01-11T16:30:00Z',
      isFavorite: true
    },
    {
      id: '4',
      title: 'Northern Lights',
      description: 'Aurora borealis in the night sky',
      url: 'https://images.unsplash.com/photo-1534452203293-49dc44327412?w=800',
      tags: ['northern lights', 'night', 'nature'],
      size: '3.5 MB',
      created_at: '2024-01-10T22:00:00Z',
      isFavorite: true
    }
  ]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Favorites</h1>
        <p className="text-muted-foreground">Your most-loved images</p>
      </div>

      {favorites.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="rounded-2xl bg-card p-12 text-center"
        >
          <div className="mx-auto mb-4 h-20 w-20 rounded-full bg-muted flex items-center justify-center">
            <Heart className="h-10 w-10 text-muted-foreground" />
          </div>
          <h2 className="text-2xl font-bold mb-2">No Favorites Yet</h2>
          <p className="text-muted-foreground mb-6">
            Start adding images to your favorites to see them here.
          </p>
          <Button asChild>
            <a href="/gallery">Browse Gallery</a>
          </Button>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {favorites.map((image, index) => (
            <motion.div
              key={image.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="group overflow-hidden">
                <div className="relative aspect-square overflow-hidden">
                  <Image
                    src={image.url}
                    alt={image.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <CardContent className="p-4">
                  <div className="space-y-2">
                    <h3 className="font-semibold line-clamp-1">{image.title}</h3>
                    {image.description && (
                      <p className="text-sm text-muted-foreground line-clamp-2">
                        {image.description}
                      </p>
                    )}
                    <div className="flex items-center justify-between pt-2 text-xs text-muted-foreground">
                      <span>{image.size}</span>
                      <span>{new Date(image.created_at).toLocaleDateString()}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}