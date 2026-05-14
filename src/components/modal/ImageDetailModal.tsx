'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { X } from 'lucice-react';
import { Button } from '@/components/ui/button';
import Image from 'next/image';

interface ImageDetailModalProps {
  image: any;
  isOpen: boolean;
  onClose: () => void;
  onFavorite: (id: string) => void;
  onDownload: (id: string) => void;
  onDelete: (id: string) => void;
}

export function ImageDetailModal({ 
  image, 
  isOpen, 
  onClose,
  onFavorite,
  onDownload,
  onDelete
}: ImageDetailModalProps) {
  const [isZoomed, setIsZoomed] = useState(false);

  if (!isOpen || !image) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="relative max-h-[90vh] max-w-4xl overflow-hidden rounded-2xl bg-background shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="absolute right-4 top-4 z-10 flex gap-2">
          <Button
            size="icon"
            variant="secondary"
            className="h-10 w-10 rounded-full bg-black/40 backdrop-blur-sm hover:bg-black/60"
            onClick={() => onFavorite(image.id)}
          >
            <Heart className="h-4 w-4" />
          </Button>
          <Button
            size="icon"
            variant="secondary"
            className="h-10 w-10 rounded-full bg-black/40 backdrop-blur-sm hover:bg-black/60"
            onClick={() => onDownload(image.id)}
          >
            <Download className="h-4 w-4" />
          </Button>
          <Button
            size="icon"
            variant="secondary"
            className="h-10 w-10 rounded-full bg-black/40 backdrop-blur-sm hover:bg-black/60"
            onClick={() => onDelete(image.id)}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
          <Button
            size="icon"
            variant="secondary"
            className="h-10 w-10 rounded-full bg-black/40 backdrop-blur-sm hover:bg-black/60"
            onClick={onClose}
          >
            <X className="h-4 w-4" />
          </Button>
        </div>

        <div className="relative aspect-[4/3] w-full">
          <Image
            src={image.url}
            alt={image.title}
            fill
            className="object-contain"
            sizes="100vw"
          />
        </div>

        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-6 pt-12">
          <h2 className="text-2xl font-bold text-white">{image.title}</h2>
          {image.description && (
            <p className="mt-2 text-gray-200">{image.description}</p>
          )}
          <div className="mt-4 flex flex-wrap gap-2">
            {image.tags?.map((tag: string) => (
              <span
                key={tag}
                className="rounded-full bg-white/10 px-3 py-1 text-sm text-white"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}