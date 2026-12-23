import React, { useState, useEffect } from 'react';
import { Camera, Image as ImageIcon, X, Maximize2, MapPin, Sparkles } from 'lucide-react';
import api from '../../services/api';
import { GalleryImage } from '../../types';
import { IMAGES } from '../../utils/images';

export const Gallery: React.FC = () => {
  const [dbImages, setDbImages] = useState<GalleryImage[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeImage, setActiveImage] = useState<{
    url: string;
    title: string;
    category?: string;
  } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchGallery = async () => {
      try {
        const res = await api.get('/gallery');
        if (res.data.success && Array.isArray(res.data.data)) {
          setDbImages(res.data.data);
        }
      } catch (err) {
        console.error('Failed to load gallery:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchGallery();
  }, []);

  // Format curated documentary images to align with GalleryImage shape
  const curatedImages = IMAGES.gallery.map((g, idx) => ({
    id: `curated-${idx}`,
    title: g.title,
    caption: 'Archival Workshop Documentation, Kagal',
    imageUrl: g.url,
    category: g.category,
    aspect: g.aspect,
    sortOrder: idx,
    isPublished: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }));

  // Combine DB images with curated images so gallery always has rich authentic photography
  const allImages = dbImages.length > 0 ? [...dbImages, ...curatedImages] : curatedImages;

  const categories = [
    'All',
    ...Array.from(new Set(allImages.map((img) => img.category || 'Workshop'))),
  ];

  const filteredImages =
    selectedCategory === 'All'
      ? allImages
      : allImages.filter((img) => (img.category || 'Workshop') === selectedCategory);

  return (
    <div className="space-y-0">
      {/* 1. Header Banner - Industrial Dark */}
      <section className="relative py-24 sm:py-28 bg-supreme-dark border-b border-supreme-charcoal-border overflow-hidden">
        <div
          className="absolute inset-0 opacity-15 bg-cover bg-center mix-blend-luminosity filter contrast-125"
          style={{ backgroundImage: `url(${IMAGES.workshopInterior})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-supreme-dark via-supreme-dark/90 to-supreme-dark/70" />
        <div className="absolute inset-0 bg-industrial-grain opacity-40 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-sm bg-supreme-green/40 border border-supreme-green text-[11px] font-heading uppercase tracking-badge text-supreme-silver">
            <span className="w-1.5 h-1.5 rounded-full bg-supreme-copper animate-pulse" />
            <span>Documentary Archive • Supreme Batteries Workshop</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-heading font-extrabold uppercase tracking-tight text-supreme-ivory max-w-4xl mx-auto leading-tight">
            Behind the Scenes in Kagal: Tools, Benches & Machines
          </h1>

          <p className="text-supreme-silver font-sans text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            A visual documentation of high-rate diagnostic load benches, armature rewinding lathes, starter motor diagnostics, and real vehicle battery installations.
          </p>
        </div>
      </section>

      {/* 2. Gallery Filter & Masonry Presentation - Warm Ivory Section */}
      <section className="section-ivory py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Category Filter Chips */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pb-6 border-b border-[#DED7C8]">
            <div>
              <span className="text-xs font-heading font-bold uppercase tracking-badge text-supreme-copper block">
                Visual Archive
              </span>
              <h2 className="text-2xl sm:text-3xl font-heading font-extrabold uppercase text-supreme-charcoal tracking-tight">
                Browse by Category
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-sm text-xs font-heading uppercase tracking-wider transition-all ${selectedCategory === cat
                      ? 'bg-supreme-charcoal text-supreme-ivory font-bold shadow-workshop-sm'
                      : 'bg-[#E5DEC9] text-supreme-charcoal hover:bg-[#D8D0BA]'
                    }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Photographic Grid */}
          {loading ? (
            <div className="text-center py-24 text-supreme-grey">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-supreme-copper border-r-transparent mb-4" />
              <p className="text-xs font-heading uppercase tracking-wider">Loading Workshop Photographs...</p>
            </div>
          ) : filteredImages.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-sm border border-[#D5CDC0] p-8 space-y-4">
              <Camera className="w-10 h-10 text-supreme-grey mx-auto" />
              <h3 className="font-heading font-bold text-2xl uppercase text-supreme-charcoal">No Photographs Found</h3>
              <p className="text-xs sm:text-sm text-[#55544E] max-w-md mx-auto">
                No images currently match the selected archive filter.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredImages.map((image, index) => {
                const imgUrl = image.imageUrl;
                return (
                  <div
                    key={image.id}
                    onClick={() =>
                      setActiveImage({
                        url: imgUrl,
                        title: image.title,
                        category: image.category || 'Workshop',
                      })
                    }
                    className="group relative bg-supreme-charcoal border border-supreme-charcoal-border rounded-sm overflow-hidden cursor-pointer hover:border-supreme-copper transition-all duration-300 shadow-workshop hover:-translate-y-1 h-80 sm:h-96"
                  >
                    <img
                      src={imgUrl}
                      alt={image.title}
                      className="w-full h-full object-cover filter contrast-105 group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-supreme-dark via-transparent to-black/30 group-hover:via-black/20 transition-all" />

                    {/* Category & Index Stamp */}
                    <div className="absolute top-3 left-3 flex items-center gap-2">
                      <span className="px-2.5 py-1 rounded-xs bg-supreme-dark/90 backdrop-blur-sm border border-supreme-charcoal-border text-[10px] font-heading uppercase tracking-wider text-supreme-copper font-bold">
                        {image.category || 'Workshop'}
                      </span>
                    </div>

                    <div className="absolute top-3 right-3 p-2 rounded-xs bg-supreme-dark/90 backdrop-blur-sm border border-supreme-charcoal-border text-supreme-silver opacity-0 group-hover:opacity-100 transition-opacity">
                      <Maximize2 className="w-4 h-4 text-supreme-copper" />
                    </div>

                    {/* Bottom Metadata */}
                    <div className="absolute bottom-0 inset-x-0 p-5 space-y-1">
                      <div className="text-[10px] font-mono text-supreme-copper uppercase">
                        ARCHIVE REF 0{index + 1} // KAGAL
                      </div>
                      <h3 className="font-heading font-bold text-lg sm:text-xl uppercase text-supreme-ivory tracking-tight group-hover:text-supreme-copper transition-colors line-clamp-1">
                        {image.title}
                      </h3>
                      {image.caption && (
                        <p className="text-xs text-supreme-silver font-sans line-clamp-1">
                          {image.caption}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* 3. Lightbox Modal */}
      {activeImage && (
        <div
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
          onClick={() => setActiveImage(null)}
        >
          <div
            className="relative max-w-5xl w-full bg-supreme-dark border border-supreme-charcoal-border rounded-sm overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between p-4 bg-supreme-charcoal border-b border-supreme-charcoal-border">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 rounded-xs bg-supreme-dark border border-supreme-charcoal-border text-[10px] font-heading font-bold uppercase tracking-badge text-supreme-copper">
                  {activeImage.category}
                </span>
                <span className="text-xs font-mono text-supreme-silver">
                  Supreme Batteries • Kagal, Kolhapur
                </span>
              </div>

              <button
                onClick={() => setActiveImage(null)}
                className="p-1.5 rounded-xs bg-supreme-dark hover:bg-supreme-charcoal-surface text-supreme-silver hover:text-supreme-ivory border border-supreme-charcoal-border transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Image Preview */}
            <div className="max-h-[75vh] flex items-center justify-center bg-black overflow-hidden p-2">
              <img
                src={activeImage.url}
                alt={activeImage.title}
                className="max-h-[70vh] w-auto object-contain rounded-xs"
              />
            </div>

            {/* Bottom Details */}
            <div className="p-4 bg-supreme-charcoal border-t border-supreme-charcoal-border flex items-center justify-between">
              <h4 className="font-heading font-bold text-lg uppercase text-supreme-ivory tracking-tight">
                {activeImage.title}
              </h4>
              <span className="text-xs font-mono text-supreme-copper">
                HIGH RESOLUTION ARCHIVE
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Gallery;
