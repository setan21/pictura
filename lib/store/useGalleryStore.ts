import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface GalleryState {
  images: Image[];
  addImage: (image: Image) => void;
  removeImage: (id: string) => void;
  updateImage: (id: string, data: Partial<Image>) => void;
  setImages: (images: Image[]) => void;
  clearImages: () => void;
}

export const useGalleryStore = create<GalleryState>()(
  persist(
    (set) => ({
      images: [],
      addImage: (image) =>
        set((state) => ({ images: [...state.images, image] })),
      removeImage: (id) =>
        set((state) => ({
          images: state.images.filter((img) => img.id !== id),
        })),
      updateImage: (id, data) =>
        set((state) => ({
          images: state.images.map((img) =>
            img.id === id ? { ...img, ...data } : img
          ),
        })),
      setImages: (images) => set({ images }),
      clearImages: () => set({ images: [] }),
    })),
    {
      name: 'gallery-storage',
    }
  )
);