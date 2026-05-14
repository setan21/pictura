'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { UploadForm } from '@/components/upload/UploadForm';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function UploadPage() {
  const [uploadComplete, setUploadComplete] = useState(false);

  const handleUpload = (files: File[], data: any) => {
    console.log('Uploading files:', files);
    console.log('Upload data:', data);
    setUploadComplete(true);
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-8">
        <Button variant="ghost" asChild className="gap-2">
          <Link href="/gallery">
            <ArrowLeft className="h-4 w-4" />
            Back to Gallery
          </Link>
        </Button>
        <h1 className="text-3xl font-bold mt-4">Upload Images</h1>
        <p className="text-muted-foreground">Add your favorite images to your collection</p>
      </div>

      {uploadComplete ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="rounded-2xl bg-card p-12 text-center"
        >
          <div className="mx-auto mb-4 h-20 w-20 rounded-full bg-green-500/10 flex items-center justify-center">
            <svg className="h-10 w-10 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold mb-2">Upload Complete!</h2>
          <p className="text-muted-foreground mb-6">
            Your images have been successfully uploaded to your gallery.
          </p>
          <Button asChild>
            <Link href="/gallery">View Gallery</Link>
          </Button>
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl bg-card p-8"
        >
          <UploadForm onUpload={handleUpload} />
        </motion.div>
      )}
    </div>
  );
}