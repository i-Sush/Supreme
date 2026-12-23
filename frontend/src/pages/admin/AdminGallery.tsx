import React, { useState, useEffect } from 'react';
import { Camera, Plus, Trash2, Eye, EyeOff, Upload, AlertCircle, X, Sparkles } from 'lucide-react';
import api from '../../services/api';
import { GalleryImage } from '../../types';

export const AdminGallery: React.FC = () => {
  const [images, setImages] = useState<GalleryImage[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  // Form State
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Workshop');
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [uploading, setUploading] = useState(false);

  const fetchGallery = async () => {
    setLoading(true);
    try {
      const res = await api.get('/admin/gallery');
      if (res.data.success) {
        setImages(res.data.data || []);
      }
    } catch (err) {
      console.error('Failed to load gallery:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGallery();
  }, []);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setErrorMessage(null);

    const formData = new FormData();
    formData.append('image', file);

    try {
      const res = await api.post('/admin/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      if (res.data.success && res.data.data) {
        setImageUrl(res.data.data.url);
      }
    } catch (err: any) {
      setErrorMessage(err.response?.data?.message || 'File upload failed.');
    } finally {
      setUploading(false);
    }
  };

  const handleCreateImage = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setSuccessMessage(null);

    if (!title.trim()) {
      setErrorMessage('Image title is required.');
      return;
    }

    if (!imageUrl.trim()) {
      setErrorMessage('Please upload or provide an image path.');
      return;
    }

    try {
      const res = await api.post('/admin/gallery', {
        title: title.trim(),
        category: category.trim(),
        description: description.trim() || undefined,
        imageUrl: imageUrl.trim(),
      });
      if (res.data.success) {
        setSuccessMessage('Gallery image added successfully.');
        setIsModalOpen(false);
        setTitle('');
        setDescription('');
        setImageUrl('');
        fetchGallery();
      }
    } catch (err: any) {
      setErrorMessage(err.response?.data?.message || 'Failed to save gallery image.');
    }
  };

  const handleDelete = async (id: string, imgTitle: string) => {
    if (!window.confirm(`Delete image "${imgTitle}"?`)) return;
    try {
      const res = await api.delete(`/admin/gallery/${id}`);
      if (res.data.success) {
        setImages(images.filter((img) => img.id !== id));
      }
    } catch (err: any) {
      alert(err.response?.data?.message || 'Failed to delete image.');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#D5CDC0] pb-6">
        <div>
          <span className="text-xs font-heading font-bold uppercase tracking-badge text-supreme-copper block">
            Visual Documentation
          </span>
          <h1 className="text-3xl font-heading font-extrabold uppercase text-supreme-charcoal tracking-tight">
            Workshop Gallery Management
          </h1>
          <p className="text-xs text-supreme-grey mt-0.5 font-sans">
            Upload and organize authentic photography of repair benches, armature rewinding, and battery bays.
          </p>
        </div>

        <button
          onClick={() => {
            setTitle('');
            setDescription('');
            setImageUrl('');
            setErrorMessage(null);
            setIsModalOpen(true);
          }}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xs text-xs font-heading font-bold uppercase tracking-wider bg-supreme-copper hover:bg-supreme-copper-hover text-supreme-ivory transition-colors shadow-copper"
        >
          <Plus className="w-4 h-4" />
          <span>Upload Photograph</span>
        </button>
      </div>

      {errorMessage && (
        <div className="p-3.5 rounded-xs bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      {successMessage && (
        <div className="p-3.5 rounded-xs bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs flex items-center gap-2">
          <Camera className="w-4 h-4 flex-shrink-0" />
          <span>{successMessage}</span>
        </div>
      )}

      {/* Gallery Cards Grid */}
      {loading ? (
        <div className="text-center py-20 text-supreme-grey text-xs font-heading uppercase tracking-wider">
          Loading gallery items...
        </div>
      ) : images.length === 0 ? (
        <div className="text-center py-16 bg-white border border-[#D5CDC0] rounded-sm text-supreme-grey text-xs font-sans shadow-sm">
          No gallery images uploaded yet. Curated high-resolution documentary photographs are rendered automatically on public pages.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {images.map((img) => (
            <div
              key={img.id}
              className="bg-white border border-[#D5CDC0] rounded-sm overflow-hidden p-4 flex flex-col justify-between space-y-3 shadow-sm hover:border-supreme-copper transition-colors"
            >
              <div className="aspect-video rounded-xs bg-supreme-charcoal border border-supreme-charcoal-border flex items-center justify-center relative overflow-hidden">
                <img
                  src={img.imageUrl}
                  alt={img.title}
                  className="w-full h-full object-cover filter contrast-105"
                  onError={(e) => {
                    // Fallback to placeholder if broken
                    (e.target as HTMLElement).style.display = 'none';
                  }}
                />
                <span className="absolute top-2 left-2 text-[9px] uppercase font-heading font-bold tracking-wider px-2 py-0.5 rounded-xs bg-supreme-dark/90 text-supreme-silver border border-supreme-charcoal-border">
                  {img.category || 'Workshop'}
                </span>
              </div>

              <div>
                <h4 className="font-heading font-bold text-sm text-supreme-charcoal uppercase line-clamp-1">
                  {img.title}
                </h4>
                {(img.caption || img.description) && (
                  <p className="text-[11px] text-supreme-grey line-clamp-2 mt-1 font-sans">
                    {img.caption || img.description}
                  </p>
                )}
                <span className="text-[9px] text-supreme-grey font-mono block mt-2 truncate">
                  {img.imageUrl}
                </span>
              </div>

              <div className="pt-2 border-t border-[#EAE4D7] flex items-center justify-between">
                <span
                  className={`text-[9px] font-heading font-bold uppercase px-2 py-0.5 rounded-xs ${
                    img.isPublished
                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-300'
                      : 'bg-gray-100 text-gray-500 border border-gray-200'
                  }`}
                >
                  {img.isPublished ? 'Live' : 'Hidden'}
                </span>

                <button
                  onClick={() => handleDelete(img.id, img.title)}
                  className="p-1.5 rounded-xs hover:bg-red-50 text-red-600"
                  title="Delete Image"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Upload Image Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white border border-[#D5CDC0] rounded-sm max-w-lg w-full p-6 space-y-4 shadow-2xl relative text-supreme-charcoal">
            <div className="flex items-center justify-between border-b border-[#EAE4D7] pb-3">
              <h3 className="font-heading font-bold text-lg uppercase tracking-wider text-supreme-charcoal">
                Add Gallery Photograph
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-supreme-grey hover:text-supreme-charcoal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateImage} className="space-y-4">
              <div>
                <label className="block text-xs font-heading font-bold uppercase tracking-wider text-supreme-charcoal mb-1">
                  Photograph Title <span className="text-supreme-copper">*</span>
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Starter Motor Testing Bench"
                  required
                  className="w-full px-3 py-2 rounded-xs bg-[#FAF7F0] border border-[#D5CDC0] text-supreme-charcoal text-xs focus:outline-none focus:border-supreme-copper"
                />
              </div>

              <div>
                <label className="block text-xs font-heading font-bold uppercase tracking-wider text-supreme-charcoal mb-1">
                  Category Tag
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-3 py-2 rounded-xs bg-[#FAF7F0] border border-[#D5CDC0] text-supreme-charcoal text-xs font-heading uppercase focus:outline-none focus:border-supreme-copper"
                >
                  <option value="Workshop">Workshop</option>
                  <option value="Repairs">Repairs & Armature</option>
                  <option value="Batteries">Batteries & Charging</option>
                  <option value="Vehicles">Customer Vehicles & Farm</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-heading font-bold uppercase tracking-wider text-supreme-charcoal mb-1">
                  Upload Image File (JPG, PNG, WebP)
                </label>
                <input
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  onChange={handleFileUpload}
                  disabled={uploading}
                  className="block w-full text-xs text-supreme-grey file:mr-4 file:py-2 file:px-4 file:rounded-xs file:border-0 file:text-xs file:font-heading file:font-bold file:uppercase file:bg-supreme-charcoal file:text-supreme-ivory hover:file:bg-supreme-copper file:cursor-pointer transition-colors"
                />
                {uploading && (
                  <p className="text-supreme-copper text-xs mt-1 font-heading uppercase">Uploading image...</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-heading font-bold uppercase tracking-wider text-supreme-charcoal mb-1">
                  Or Direct Image Path / URL <span className="text-supreme-copper">*</span>
                </label>
                <input
                  type="text"
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  placeholder="https://... or /uploads/..."
                  required
                  className="w-full px-3 py-2 rounded-xs bg-[#FAF7F0] border border-[#D5CDC0] text-supreme-charcoal text-xs font-mono focus:outline-none focus:border-supreme-copper"
                />
              </div>

              <div>
                <label className="block text-xs font-heading font-bold uppercase tracking-wider text-supreme-charcoal mb-1">
                  Caption / Description
                </label>
                <textarea
                  rows={2}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Brief details about the equipment or operation shown..."
                  className="w-full px-3 py-2 rounded-xs bg-[#FAF7F0] border border-[#D5CDC0] text-supreme-charcoal text-xs focus:outline-none focus:border-supreme-copper font-sans"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-4 border-t border-[#EAE4D7]">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-xs text-xs font-heading font-bold uppercase tracking-wider bg-white hover:bg-[#FAF7F0] text-supreme-grey border border-[#D5CDC0]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xs text-xs font-heading font-bold uppercase tracking-wider bg-supreme-copper hover:bg-supreme-copper-hover text-supreme-ivory transition-colors shadow-copper"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Save Image</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminGallery;
