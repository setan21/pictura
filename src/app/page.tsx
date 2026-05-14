'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowRight, Upload, Image, Heart, Share2 } from 'lucide-react';
import Link from 'next/link';

export default function LandingPage() {
  return (
    <div className="space-y-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-purple-900 via-indigo-900 to-cyan-900 py-24 text-center">
        <div className="absolute inset-0 bg-[url('/images/hero-bg.png')] bg-cover bg-center opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
        
        <div className="container relative mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="mb-6 text-4xl font-bold tracking-tight text-white md:text-6xl lg:text-7xl">
              <span className="block gradient-text">Your Personal</span>
              <span className="block">Image Shop</span>
            </h1>
            <p className="mx-auto mb-8 max-w-2xl text-lg text-purple-100 md:text-xl">
              Store, organize, and showcase your favorite images with a premium experience. 
              Fast, secure, and beautifully designed.
            </p>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button size="lg" className="gap-2 bg-white text-purple-900 hover:bg-purple-50">
                <Upload className="h-5 w-5" />
                Start Upload
              </Button>
              <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10 hover:text-white">
                <ArrowRight className="h-5 w-5" />
                Explore Gallery
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Features That Make It Special</h2>
          <p className="mt-4 text-muted-foreground">Everything you need to manage your image collection</p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {[
            {
              icon: <Upload className="h-8 w-8" />,
              title: 'Easy Upload',
              description: 'Drag and drop multiple images at once with progress tracking'
            },
            {
              icon: <Image className="h-8 w-8" />,
              title: 'Beautiful Gallery',
              description: 'Premium card-based design that looks great on any device'
            },
            {
              icon: <Heart className="h-8 w-8" />,
              title: 'Favorites System',
              description: 'Quickly save and access your most-loved images'
            },
            {
              icon: <Share2 className="h-8 w-8" />,
              title: 'Easy Sharing',
              description: 'Share individual images or entire albums with friends'
            },
            {
              icon: <div className="h-8 w-8 rounded-full bg-gradient-to-r from-purple-500 to-cyan-500" />,
              title: 'Dark Mode',
              description: 'Eye-friendly dark theme with customizable accent colors'
            },
            {
              icon: <div className="h-8 w-8 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500" />,
              title: 'Fast Performance',
              description: 'Optimized for speed with lazy loading and smart caching'
            }
          ].map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="rounded-2xl bg-card p-8 shadow-lg transition-all hover:shadow-xl hover:scale-105"
            >
              <div className="mb-4 rounded-xl bg-gradient-to-br from-purple-500/10 to-cyan-500/10 p-3 w-fit">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-purple-600 to-cyan-600 py-16 px-8 text-center">
          <div className="absolute inset-0 bg-[url('/images/cta-bg.png')] bg-cover bg-center opacity-20" />
          <div className="relative z-10">
            <h2 className="text-3xl font-bold text-white mb-4">Ready to Start Your Collection?</h2>
            <p className="text-purple-100 mb-8 max-w-2xl mx-auto">
              Join thousands of users who trust Pictura for their image storage needs.
              Upload your first image today and experience the difference.
            </p>
            <Button size="lg" className="bg-white text-purple-600 hover:bg-purple-50">
              Get Started Now
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}