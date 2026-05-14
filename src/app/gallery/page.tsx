'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { GalleryGrid } from '@/components/gallery/GalleryGrid';
import { Button } from '@/components/ui/button';
import { Upload } from 'lucide-react';
import Link from 'next/link';

export default function GalleryPage() {
  const [images, setImages] = useState([
    {
      id: '1',
      title: 'Mountain Sunset',
      description: 'Beautiful sunset over the mountains',
      url: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800',
      tags: ['nature', 'mountain', 'sunset'],
      size: '2.4 MB',
      created_at: '2024-01-15T10:30:00Z',
      isFavorite: false,
      isRecent: true
    },
    {
      id: '2',
      title: 'City Lights',
      description: 'Night view of the city skyline',
      url: 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=800',
      tags: ['city', 'night', 'urban'],
      size: '1.8 MB',
      created_at: '2024-01-14T08:20:00Z',
      isFavorite: true,
      isRecent: true
    },
    {
      id: '3',
      title: 'Ocean Waves',
      description: 'Powerful waves crashing on the shore',
      url: 'https://images.unsplash.com/photo-1505118380757-91f5f5632de0?w=800',
      tags: ['ocean', 'water', 'nature'],
      size: '3.1 MB',
      created_at: '2024-01-13T14:45:00Z',
      isFavorite: false,
      isRecent: true
    },
    {
      id: '4',
      title: 'Forest Path',
      description: 'A peaceful walk through the forest',
      url: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800',
      tags: ['forest', 'nature', 'path'],
      size: '2.8 MB',
      created_at: '2024-01-12T09:15:00Z',
      isFavorite: false,
      isRecent: false
    },
    {
      id: '5',
      title: 'Desert Dunes',
      description: 'Golden sand dunes at sunset',
      url: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800',
      tags: ['desert', 'sand', 'sunset'],
      size: '2.2 MB',
      created_at: '2024-01-11T16:30:00Z',
      isFavorite: true,
      isRecent: false
    },
    {
      id: '6',
      title: 'Northern Lights',
      description: 'Aurora borealis in the night sky',
      url: 'https://images.unsplash.com/photo-1534452203293-49dc44327412?w=800',
      tags: ['northern lights', 'night', 'nature'],
      size: '3.5 MB',
      created_at: '2024-01-10T22:00:00Z',
      isFavorite: false,
      isRecent: false
    }
  ]);

  const handleFavorite = (id: string) => {
    setImages(prev => prev.map(img => 
      img.id === id ? { ...img, isFavorite: !img.isFavorite } : img
    ));
  };

  const handleView = (id: string) => {
    console.log('View image:', id);
  };

  const handleDownload = (id: string) => {
    console.log('Download image:', id);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">My Gallery</h1>
          <p className="text-muted-foreground">Manage and organize your images</p>
        </div>
        <Button asChild className="gap-2">
          <Link href="/upload">
            <Upload className="h-4 w-4" />
            Upload Image
          </Link>
        </Button>
      </div>

      <GalleryGrid 
        images={images}
        onFavorite={handleFavorite}
        onView={handleView}
        onDownload={handleDownload}
      />
    </div>
  );
}