import React, { useState, useEffect } from 'react';
import { Camera, Plus, Trash2, Eye, EyeOff, Upload, AlertCircle, X } from 'lucide-react';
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
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-heading font-extrabold uppercase text-white">
            Gallery Management
          </h1>
          <p className="text-xs text-supreme-grey mt-0.5">
            Upload and organize authentic workshop, diagnostics, and battery installation images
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
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider bg-supreme-blue hover:bg-supreme-blue-hover text-white transition-all shadow-glow-blue-sm"
        >
          <Plus className="w-4 h-4" />
          <span>Upload Image</span>
        </button>
      </div>

      {errorMessage && (
        <div className="p-3.5 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs flex items-center gap-2">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      {successMessage && (
        <div className="p-3.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs flex items-center gap-2">
          <Camera className="w-4 h-4 flex-shrink-0" />
          <span>{successMessage}</span>
        </div>
      )}

      {/* Gallery Cards Grid */}
      {loading ? (
        <div className="text-center py-20 text-supreme-silver text-xs uppercase tracking-wider">
          Loading gallery items...
        </div>
      ) : images.length === 0 ? (
        <div className="text-center py-16 bg-supreme-charcoal border border-supreme-border rounded-xl text-supreme-grey text-xs">
          No gallery images uploaded yet.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {images.map((img) => (
            <div
              key={img.id}
              className="bg-supreme-charcoal border border-supreme-border rounded-xl overflow-hidden p-4 flex flex-col justify-between space-y-3 shadow-sm hover:border-supreme-blue/40 transition-colors"
            >
              <div className="aspect-video rounded-lg bg-supreme-surface border border-supreme-border flex items-center justify-center relative overflow-hidden">
                <Camera className="w-8 h-8 text-supreme-blue" />
                <span className="absolute top-2 left-2 text-[9px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-supreme-dark/80 text-supreme-silver border border-supreme-border">
                  {img.category || 'Workshop'}
                </span>
              </div>

              <div>
                <h4 className="font-heading font-bold text-sm text-white line-clamp-1">
                  {img.title}
                </h4>
                {img.description && (
                  <p className="text-[11px] text-supreme-grey line-clamp-2 mt-1">
                    {img.description}
                  </p>
                )}
                <span className="text-[9px] text-supreme-muted font-mono block mt-2">
                  Ref: {img.imageUrl}
                </span>
              </div>

              <div className="pt-2 border-t border-supreme-border/60 flex items-center justify-between">
                <span
                  className={`text-[9px] font-bold uppercase px-2 py-0.5 rounded ${
                    img.isPublished
                      ? 'bg-emerald-500/10 text-emerald-400'
                      : 'bg-supreme-muted/20 text-supreme-muted'
                  }`}
                >
                  {img.isPublished ? 'Published' : 'Hidden'}
                </span>

                <button
                  onClick={() => handleDelete(img.id, img.title)}
                  className="p-1.5 rounded hover:bg-rose-500/20 text-rose-400"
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
          <div className="bg-supreme-charcoal border border-supreme-border rounded-xl max-w-lg w-full p-6 space-y-4 shadow-2xl relative">
            <div className="flex items-center justify-between border-b border-supreme-border pb-3">
              <h3 className="font-heading font-bold text-lg uppercase tracking-wider text-white">
                Add Gallery Photograph
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-supreme-grey hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateImage} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-supreme-silver mb-1">
                  Image Title <span className="text-supreme-blue">*</span>
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Starter Motor Testing Bench"
                  required
                  className="w-full px-3 py-2 rounded-lg bg-supreme-surface border border-supreme-border text-white text-xs focus:outline-none focus:border-supreme-blue"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-supreme-silver mb-1">
                  Category
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-supreme-surface border border-supreme-border text-white text-xs focus:outline-none focus:border-supreme-blue"
                >
                  <option value="Workshop">Workshop & Diagnostic Bench</option>
                  <option value="Repairs">Repairs & Armature</option>
                  <option value="Batteries">Battery Stock & Verification</option>
                  <option value="Vehicles">Vehicles & Heavy Equipment</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-supreme-silver mb-1">
                  Description <span className="text-supreme-muted font-normal">(Optional)</span>
                </label>
                <textarea
                  rows={2}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Brief context regarding equipment or procedure shown..."
                  className="w-full px-3 py-2 rounded-lg bg-supreme-surface border border-supreme-border text-white text-xs focus:outline-none focus:border-supreme-blue"
                />
              </div>

              {/* Upload Input */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-supreme-silver mb-1">
                  Upload Physical File (JPG, PNG, WebP)
                </label>
                <input
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  onChange={handleFileUpload}
                  disabled={uploading}
                  className="block w-full text-xs text-supreme-silver file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-xs file:font-bold file:uppercase file:bg-supreme-blue file:text-white hover:file:bg-supreme-blue-hover file:cursor-pointer"
                />
                {uploading && <p className="text-xs text-supreme-blue mt-1">Uploading image...</p>}
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-supreme-silver mb-1">
                  Or Image Reference URL
                </label>
                <input
                  type="text"
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  placeholder="/gallery/sample.jpg"
                  className="w-full px-3 py-2 rounded-lg bg-supreme-surface border border-supreme-border text-white text-xs focus:outline-none focus:border-supreme-blue font-mono"
                />
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-supreme-border">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-lg text-xs font-bold uppercase bg-supreme-surface text-supreme-silver border border-supreme-border"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg text-xs font-bold uppercase bg-supreme-blue hover:bg-supreme-blue-hover text-white shadow-glow-blue-sm"
                >
                  Save Gallery Item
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
