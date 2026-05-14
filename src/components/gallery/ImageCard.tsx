import { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, MoreVertical, Download, Eye } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import Image from 'next/image';

interface ImageCardProps {
  id: string;
  title: string;
  description?: string;
  imageUrl: string;
  tags?: string[];
  size?: string;
  date?: string;
  isFavorite?: boolean;
  onFavorite?: (id: string) => void;
  onView?: (id: string) => void;
  onDownload?: (id: string) => void;
}

export function ImageCard({
  id,
  title,
  description,
  imageUrl,
  tags = [],
  size,
  date,
  isFavorite = false,
  onFavorite,
  onView,
  onDownload,
}: ImageCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      whileHover={{ y: -5 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Card className="group relative overflow-hidden border-border/50 bg-card/50 backdrop-blur-sm transition-all duration-300 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/10">
        {/* Image Container */}
        <div className="relative aspect-square overflow-hidden">
          <Image
            src={imageUrl}
            alt={title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-110"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          
          {/* Action Buttons */}
          <div className={cn(
            "absolute top-3 right-3 flex gap-2 transition-all duration-300",
            isHovered ? "opacity-100 translate-x-0" : "opacity-0 translate-x-4"
          )}>
            <Button
              size="icon"
              variant="secondary"
              className="h-8 w-8 rounded-full bg-black/40 backdrop-blur-sm hover:bg-black/60"
              onClick={() => onView?.(id)}
            >
              <Eye className="h-4 w-4" />
            </Button>
            <Button
              size="icon"
              variant="secondary"
              className="h-8 w-8 rounded-full bg-black/40 backdrop-blur-sm hover:bg-black/60"
              onClick={() => onDownload?.(id)}
            >
              <Download className="h-4 w-4" />
            </Button>
          </div>
          
          {/* Favorite Button */}
          <Button
            size="icon"
            variant="ghost"
            className={cn(
              "absolute top-3 left-3 h-8 w-8 rounded-full transition-all",
              isFavorite 
                ? "bg-red-500/20 text-red-500 hover:bg-red-500/30" 
                : "bg-black/40 text-white/70 backdrop-blur-sm hover:bg-black/60 hover:text-white"
            )}
            onClick={() => onFavorite?.(id)}
          >
            <Heart className={cn("h-4 w-4", isFavorite && "fill-current")} />
          </Button>
        </div>

        {/* Content */}
        <CardContent className="p-4">
          <div className="space-y-2">
            <h3 className="font-display font-semibold text-foreground line-clamp-1">
              {title}
            </h3>
            
            {description && (
              <p className="text-sm text-muted-foreground line-clamp-2">
                {description}
              </p>
            )}
            
            {/* Tags */}
            {tags.length > 0 && (
              <div className="flex flex-wrap gap-1">
                {tags.slice(0, 3).map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-primary/10 px-2 py-1 text-xs text-primary"
                  >
                    {tag}
                  </span>
                ))}
                {tags.length > 3 && (
                  <span className="rounded-full bg-muted px-2 py-1 text-xs text-muted-foreground">
                    +{tags.length - 3}
                  </span>
                )}
              </div>
            )}
            
            {/* Metadata */}
            <div className="flex items-center justify-between pt-2 text-xs text-muted-foreground">
              {size && <span>{size}</span>}
              {date && <span>{date}</span>}
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}