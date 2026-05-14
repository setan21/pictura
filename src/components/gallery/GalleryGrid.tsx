'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, Grid3x3, Heart, Clock, Star } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ImageCard } from './ImageCard';
import { useDebounce } from '@/lib/hooks/useDebounce';

interface GalleryGridProps {
  images: any[];
  onFavorite: (id: string) => void;
  onView: (id: string) => void;
  onDownload: (id: string) => void;
}

export function GalleryGrid({ 
  images = [], 
  onFavorite,
  onView,
  onDownload
}: GalleryGridProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState('all');
  const [sort, setSort] = useState('newest');
  const debouncedSearch = useDebounce(searchQuery, 300);

  // Filter images based on search and filters
  const filteredImages = images.filter(image => {
    const matchesSearch = debouncedSearch 
      ? image.title.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
        image.description?.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
        image.tags?.some((tag: string) => tag.toLowerCase().includes(debouncedSearch.toLowerCase()))
      : true;
    
    const matchesFilter = filter === 'all' || 
      (filter === 'favorites' && image.isFavorite) ||
      (filter === 'album' && image.album) ||
      (filter === 'recent' && image.isRecent);
    
    return matchesSearch && matchesFilter;
  });

  // Sort images
  const sortedImages = [...filteredImages].sort((a, b) => {
    switch (sort) {
      case 'newest':
        return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
      case 'oldest':
        return new Date(a.created_at).getTime() - new Date(b.created_at).getTime();
      case 'az':
        return a.title.localeCompare(b.title);
      case 'size':
        return (b.size || 0) - (a.size || 0);
      default:
        return 0;
    }
  });

  return (
    <div className="space-y-6">
      {/* Search & Filter Bar */}
      <div className="sticky top-16 z-10 mb-6 flex flex-col gap-4 rounded-xl bg-background/80 p-4 backdrop-blur-sm md:flex-row md:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search images, tags, albums..."
            className="pl-10"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        
        <div className="flex flex-wrap items-center gap-2">
          <Button
            variant={filter === 'all' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setFilter('all')}
            className="gap-2"
          >
            <Grid3x3 className="h-4 w-4" />
            <span>All</span>
          </Button>
          <Button
            variant={filter === 'favorites' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setFilter('favorites')}
            className="gap-2"
          >
            <Heart className="h-4 w-4" />
            <span>Favorites</span>
          </Button>
          <Button
            variant={filter === 'recent' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setFilter('recent')}
            className="gap-2"
          >
            <Clock className="h-4 w-4" />
            <span>Recent</span>
          </Button>
          <Button
            variant={filter === 'album' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setFilter('album')}
            className="gap-2"
          >
            <Star className="h-4 w-4" />
            <span>Albums</span>
          </Button>
        </div>
      </div>

      {/* Image Grid */}
      <motion.div 
        className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5"
        initial="hidden"
        animate="visible"
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: {
              staggerChildren: 0.1
            }
          }
        }}
      >
        {sortedImages.map((image) => (
          <motion.div
            key={image.id}
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 }
            }}
          >
            <ImageCard
              id={image.id}
              title={image.title}
              description={image.description}
              imageUrl={image.url}
              tags={image.tags}
              size={image.size}
              date={new Date(image.created_at).toLocaleDateString()}
              isFavorite={image.isFavorite}
              onFavorite={onFavorite}
              onView={onView}
              onDownload={onDownload}
            />
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}