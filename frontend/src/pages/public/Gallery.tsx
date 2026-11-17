import React, { useState, useEffect } from 'react';
import { Camera, Image as ImageIcon, X, Maximize2 } from 'lucide-react';
import api from '../../services/api';
import { GalleryImage } from '../../types';

export const Gallery: React.FC = () => {
  const [images, setImages] = useState<GalleryImage[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeImage, setActiveImage] = useState<GalleryImage | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchGallery = async () => {
      try {
        const res = await api.get('/gallery');
        if (res.data.success) {
          setImages(res.data.data || []);
        }
      } catch (err) {
        console.error('Failed to load gallery:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchGallery();
  }, []);

  const categories = [
    'All',
    ...Array.from(new Set(images.map((img) => img.category || 'Workshop'))),
  ];

  const filteredImages =
    selectedCategory === 'All'
      ? images
      : images.filter((img) => (img.category || 'Workshop') === selectedCategory);

  return (
    <div className="space-y-16 pb-20">
      {/* Header */}
      <section className="relative py-16 bg-supreme-charcoal border-b border-supreme-border overflow-hidden">
        <div className="absolute inset-0 bg-automotive-grid opacity-20 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-supreme-blue">
            Behind the Scenes
          </span>
          <h1 className="text-4xl sm:text-5xl font-heading font-extrabold uppercase text-white mt-2">
            Workshop & Service Gallery
          </h1>
          <p className="text-supreme-silver text-sm sm:text-base max-w-2xl mx-auto mt-3">
            A glimpse into our diagnostic benches, battery testing stations, armature rewinding facilities, and customer vehicle services in Kagal.
          </p>
        </div>
      </section>

      {/* Category Filter Chips */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${
                selectedCategory === cat
                  ? 'bg-supreme-blue text-white shadow-glow-blue-sm'
                  : 'bg-supreme-charcoal text-supreme-silver hover:bg-supreme-surface border border-supreme-border'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {loading ? (
          <div className="text-center py-24 text-supreme-silver">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-supreme-blue border-r-transparent mb-4" />
            <p className="text-xs uppercase tracking-wider">Loading Gallery...</p>
          </div>
        ) : filteredImages.length === 0 ? (
          <div className="text-center py-20 bg-supreme-charcoal rounded-xl border border-supreme-border p-8">
            <Camera className="w-10 h-10 text-supreme-grey mx-auto mb-3" />
            <h3 className="font-heading font-bold text-xl text-white">No Images Found</h3>
            <p className="text-supreme-silver text-xs max-w-md mx-auto mt-1">
              Photographs will appear here once uploaded via the admin panel.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredImages.map((image) => (
              <div
                key={image.id}
                onClick={() => setActiveImage(image)}
                className="group relative bg-supreme-charcoal border border-supreme-border rounded-xl overflow-hidden cursor-pointer hover:border-supreme-blue/60 transition-all hover:-translate-y-1 shadow-sm aspect-video sm:aspect-square flex flex-col justify-end p-4"
              >
                {/* Fallback Graphic Pattern for Images */}
                <div className="absolute inset-0 bg-gradient-to-t from-supreme-dark via-supreme-charcoal/80 to-supreme-surface flex items-center justify-center p-6">
                  <div className="text-center space-y-2 opacity-60 group-hover:opacity-100 transition-opacity">
                    <div className="w-14 h-14 rounded-xl bg-supreme-dark border border-supreme-border mx-auto flex items-center justify-center">
                      <ImageIcon className="w-7 h-7 text-supreme-blue" />
                    </div>
                    <span className="text-[10px] text-supreme-grey uppercase tracking-widest block font-mono">
                      {image.category || 'Workshop'}
                    </span>
                  </div>
                </div>

                {/* Overlay Details */}
                <div className="relative z-10 bg-supreme-dark/90 backdrop-blur-md p-3 rounded-lg border border-supreme-border/70 group-hover:border-supreme-blue/40 transition-colors">
                  <div className="flex items-center justify-between">
                    <h3 className="font-heading font-bold text-sm text-white truncate">
                      {image.title}
                    </h3>
                    <Maximize2 className="w-3.5 h-3.5 text-supreme-blue flex-shrink-0 ml-1 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  {image.description && (
                    <p className="text-[11px] text-supreme-grey truncate mt-0.5">
                      {image.description}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Lightbox Modal */}
      {activeImage && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setActiveImage(null)}
        >
          <div
            className="bg-supreme-charcoal border border-supreme-border rounded-2xl max-w-2xl w-full p-6 space-y-4 relative shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setActiveImage(null)}
              className="absolute top-4 right-4 p-2 rounded-lg bg-supreme-surface border border-supreme-border text-supreme-silver hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="aspect-video rounded-xl bg-supreme-dark border border-supreme-border flex flex-col items-center justify-center p-8 text-center space-y-3">
              <div className="w-20 h-20 rounded-2xl bg-supreme-charcoal border border-supreme-border flex items-center justify-center">
                <Camera className="w-10 h-10 text-supreme-blue" />
              </div>
              <p className="text-xs font-mono uppercase text-supreme-grey tracking-wider">
                Category: {activeImage.category || 'Workshop'}
              </p>
            </div>

            <div className="space-y-1">
              <h3 className="text-xl font-heading font-bold uppercase text-white">
                {activeImage.title}
              </h3>
              {activeImage.description && (
                <p className="text-xs text-supreme-silver leading-relaxed">
                  {activeImage.description}
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Gallery;
