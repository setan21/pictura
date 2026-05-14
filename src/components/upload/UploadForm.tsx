'use client';

import { useState, useRef, useEffect } from 'react';
import { Upload, X, Image as ImageIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useDropzone } from 'react-dropzone';
import { toast } from 'sonner';

interface UploadFormProps {
  onUpload: (files: File[], data: any) => void;
}

export function UploadForm({ onUpload }: UploadFormProps) {
  const [files, setFiles] = useState<File[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const dropzoneRef = useRef<HTMLDivElement>(null);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop: (acceptedFiles) => {
      setFiles(acceptedFiles);
    },
    maxFiles: 10,
    accept: {
      'image/*': []
    }
  });

  const handleUpload = () => {
    if (files.length === 0) {
      toast.error('No files selected');
      return;
    }
    
    setIsUploading(true);
    // Simulate upload progress
    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 95) {
          clearInterval(interval);
          return 95;
        }
        return prev + 5;
      });
    }, 100);
    
    setTimeout(() => {
      onUpload(files, {});
      setIsUploading(false);
      setUploadProgress(0);
      setFiles([]);
      clearInterval(interval);
    }, 2000);
  };

  return (
    <div className="space-y-6">
      <div
        {...getRootProps()}
        className="border-2 border-dashed border-muted-foreground/20 rounded-xl p-8 text-center cursor-pointer transition-colors hover:border-primary/50"
        ref={dropzoneRef}
      >
        <input {...getInputProps()} />
        <div className="space-y-4">
          <div className="mx-auto h-12 w-12 text-muted-foreground">
            <Upload className="mx-auto h-12 w-12" />
          </div>
          <div className="text-center">
            <p className="text-lg font-medium">Drag & drop images here</p>
            <p className="text-sm text-muted-foreground">
              {isDragActive ? 'Drop the files here...' : 'Click or drag files to this area to upload'}
            </p>
          </div>
        </div>
      </div>

      {files.length > 0 && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 md:grid-cols-3">
            {files.map((file, index) => (
              <div key={index} className="flex items-center justify-between rounded-md bg-muted p-3">
                <div className="flex items-center gap-2">
                  <ImageIcon className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm font-medium">{file.name}</span>
                </div>
                <span className="text-xs text-muted-foreground">
                  {(file.size / 1024).toFixed(1)} KB
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="flex justify-end">
        <Button 
          onClick={handleUpload}
          disabled={isUploading || files.length === 0}
          className="w-full sm:w-auto"
        >
          {isUploading ? (
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 animate-pulse rounded-full bg-white" />
              <span>Uploading... {uploadProgress}%</span>
            </div>
          ) : (
            'Upload Images'
          )}
        </Button>
      </div>
    </div>
  );
}