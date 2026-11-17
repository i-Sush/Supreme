import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  ArrowLeft,
  Save,
  Upload,
  Plus,
  Trash2,
  AlertCircle,
  CheckCircle2,
  X,
} from 'lucide-react';
import api from '../../services/api';
import { Brand, Category } from '../../types';

const productSchema = z.object({
  name: z.string().min(2, 'Product name is required'),
  slug: z.string().optional(),
  brandId: z.string().min(1, 'Please select a brand'),
  categoryId: z.string().min(1, 'Please select a category'),
  description: z.string().min(10, 'Full description must be at least 10 characters'),
  shortDescription: z.string().optional(),
  imageUrl: z.string().min(1, 'Product image is required'),
  price: z.string().optional(),
  warrantyMonths: z.string().optional(),
  capacityAh: z.string().optional(),
  voltage: z.string().optional(),
  isAvailable: z.boolean().default(true),
  isFeatured: z.boolean().default(false),
  isPublished: z.boolean().default(true),
});

type ProductFormData = z.infer<typeof productSchema>;

export const AdminProductForm: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const isEdit = !!id;
  const navigate = useNavigate();

  const [brands, setBrands] = useState<Brand[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(isEdit);
  const [serverError, setServerError] = useState<string | null>(null);

  // Dynamic Specifications State (key-value pairs)
  const [specsList, setSpecsList] = useState<{ key: string; value: string }[]>([
    { key: 'batteryType', value: 'Maintenance Free' },
    { key: 'crankingAmps', value: '' },
    { key: 'dimensions', value: '' },
  ]);

  // Vehicle Compatibility Chips State
  const [compatibilityList, setCompatibilityList] = useState<string[]>([]);
  const [newVehicleInput, setNewVehicleInput] = useState('');

  // Image Upload State
  const [uploadingImage, setUploadingImage] = useState(false);
  const [imagePreview, setImagePreview] = useState<string>('');

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<ProductFormData>({
    resolver: zodResolver(productSchema),
    defaultValues: {
      name: '',
      slug: '',
      brandId: '',
      categoryId: '',
      description: '',
      shortDescription: '',
      imageUrl: '/products/default-battery.jpg',
      price: '',
      warrantyMonths: '24',
      capacityAh: '',
      voltage: '12V',
      isAvailable: true,
      isFeatured: false,
      isPublished: true,
    },
  });

  const currentImageUrl = watch('imageUrl');

  useEffect(() => {
    // Load brands & categories
    Promise.all([api.get('/brands'), api.get('/categories')]).then(([bRes, cRes]) => {
      if (bRes.data.success) setBrands(bRes.data.data || []);
      if (cRes.data.success) setCategories(cRes.data.data || []);
    });

    if (isEdit) {
      api
        .get(`/admin/products/${id}`)
        .then((res) => {
          if (res.data.success && res.data.data) {
            const p = res.data.data;
            setValue('name', p.name);
            setValue('slug', p.slug);
            setValue('brandId', p.brandId);
            setValue('categoryId', p.categoryId);
            setValue('description', p.description);
            setValue('shortDescription', p.shortDescription || '');
            setValue('imageUrl', p.imageUrl);
            setImagePreview(p.imageUrl);
            setValue('price', p.price ? String(p.price) : '');
            setValue('warrantyMonths', p.warrantyMonths ? String(p.warrantyMonths) : '24');
            setValue('capacityAh', p.capacityAh || '');
            setValue('voltage', p.voltage || '12V');
            setValue('isAvailable', p.isAvailable);
            setValue('isFeatured', p.isFeatured);
            setValue('isPublished', p.isPublished);

            if (p.specifications && typeof p.specifications === 'object') {
              const parsed = Object.entries(p.specifications).map(([k, v]) => ({
                key: k,
                value: String(v),
              }));
              if (parsed.length > 0) setSpecsList(parsed);
            }

            if (Array.isArray(p.vehicleCompatibility)) {
              setCompatibilityList(p.vehicleCompatibility);
            }
          }
        })
        .catch((err) => {
          setServerError('Failed to fetch existing product details.');
        })
        .finally(() => {
          setLoading(false);
        });
    }
  }, [id, isEdit, setValue]);

  // Image file upload handler
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingImage(true);
    setServerError(null);

    const formData = new FormData();
    formData.append('image', file);

    try {
      const res = await api.post('/admin/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      if (res.data.success && res.data.data) {
        const url = res.data.data.url;
        setValue('imageUrl', url);
        setImagePreview(url);
      }
    } catch (err: any) {
      setServerError(err.response?.data?.message || 'Image upload failed. Allowed: JPG, PNG, WebP.');
    } finally {
      setUploadingImage(false);
    }
  };

  // Add / remove spec pair
  const addSpecRow = () => {
    setSpecsList([...specsList, { key: '', value: '' }]);
  };

  const removeSpecRow = (idx: number) => {
    setSpecsList(specsList.filter((_, i) => i !== idx));
  };

  const updateSpecRow = (idx: number, field: 'key' | 'value', text: string) => {
    const updated = [...specsList];
    updated[idx][field] = text;
    setSpecsList(updated);
  };

  // Add / remove vehicle chip
  const addVehicleChip = () => {
    if (!newVehicleInput.trim()) return;
    if (!compatibilityList.includes(newVehicleInput.trim())) {
      setCompatibilityList([...compatibilityList, newVehicleInput.trim()]);
    }
    setNewVehicleInput('');
  };

  const removeVehicleChip = (index: number) => {
    setCompatibilityList(compatibilityList.filter((_, i) => i !== index));
  };

  const onSubmit = async (data: ProductFormData) => {
    setServerError(null);

    // Build specs object from key-value rows
    const specsObj: Record<string, string> = {};
    for (const s of specsList) {
      if (s.key.trim() && s.value.trim()) {
        specsObj[s.key.trim()] = s.value.trim();
      }
    }

    const payload = {
      name: data.name.trim(),
      slug: data.slug?.trim() || undefined,
      brandId: data.brandId,
      categoryId: data.categoryId,
      description: data.description.trim(),
      shortDescription: data.shortDescription?.trim() || undefined,
      imageUrl: data.imageUrl,
      price: data.price ? parseFloat(data.price) : null,
      warrantyMonths: data.warrantyMonths ? parseInt(data.warrantyMonths, 10) : 24,
      capacityAh: data.capacityAh?.trim() || undefined,
      voltage: data.voltage?.trim() || '12V',
      specifications: specsObj,
      vehicleCompatibility: compatibilityList,
      isAvailable: data.isAvailable,
      isFeatured: data.isFeatured,
      isPublished: data.isPublished,
    };

    try {
      if (isEdit) {
        await api.put(`/admin/products/${id}`, payload);
      } else {
        await api.post('/admin/products', payload);
      }
      navigate('/admin/products');
    } catch (err: any) {
      setServerError(
        err.response?.data?.message || 'Failed to save product. Please check the fields and try again.'
      );
    }
  };

  if (loading) {
    return (
      <div className="text-center py-20 text-supreme-silver text-xs uppercase tracking-wider">
        Loading product data...
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-4xl mx-auto pb-16">
      {/* Top Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link
            to="/admin/products"
            className="p-2 rounded-lg bg-supreme-charcoal border border-supreme-border text-supreme-grey hover:text-white"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <h1 className="text-2xl font-heading font-extrabold uppercase text-white">
            {isEdit ? 'Edit Battery Product' : 'Add New Battery'}
          </h1>
        </div>
      </div>

      {serverError && (
        <div className="p-3.5 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs flex items-center gap-2">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          <span>{serverError}</span>
        </div>
      )}

      {/* Product Form */}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Core Attributes Card */}
        <div className="bg-supreme-charcoal border border-supreme-border rounded-xl p-6 space-y-4">
          <h2 className="text-sm font-bold uppercase tracking-wider text-supreme-blue border-b border-supreme-border pb-2">
            1. Core Information
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Brand */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-supreme-silver mb-1.5">
                Battery Brand <span className="text-supreme-blue">*</span>
              </label>
              <select
                {...register('brandId')}
                className="w-full px-3 py-2.5 rounded-lg bg-supreme-surface border border-supreme-border text-white text-xs sm:text-sm focus:outline-none focus:border-supreme-blue"
              >
                <option value="">Select Brand</option>
                {brands.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.name}
                  </option>
                ))}
              </select>
              {errors.brandId && (
                <p className="text-rose-400 text-[11px] mt-1">{errors.brandId.message}</p>
              )}
            </div>

            {/* Category */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-supreme-silver mb-1.5">
                Category <span className="text-supreme-blue">*</span>
              </label>
              <select
                {...register('categoryId')}
                className="w-full px-3 py-2.5 rounded-lg bg-supreme-surface border border-supreme-border text-white text-xs sm:text-sm focus:outline-none focus:border-supreme-blue"
              >
                <option value="">Select Category</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
              {errors.categoryId && (
                <p className="text-rose-400 text-[11px] mt-1">{errors.categoryId.message}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Product Name */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-supreme-silver mb-1.5">
                Product Name <span className="text-supreme-blue">*</span>
              </label>
              <input
                type="text"
                {...register('name')}
                placeholder="e.g. Amaron Hi-Life Flo (BH42B20L)"
                className="w-full px-3 py-2.5 rounded-lg bg-supreme-surface border border-supreme-border text-white text-xs sm:text-sm focus:outline-none focus:border-supreme-blue"
              />
              {errors.name && (
                <p className="text-rose-400 text-[11px] mt-1">{errors.name.message}</p>
              )}
            </div>

            {/* Slug */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-supreme-silver mb-1.5">
                URL Slug <span className="text-supreme-muted font-normal">(Auto-generated if empty)</span>
              </label>
              <input
                type="text"
                {...register('slug')}
                placeholder="e.g. amaron-hi-life-flo-bh42b20l"
                className="w-full px-3 py-2.5 rounded-lg bg-supreme-surface border border-supreme-border text-white text-xs sm:text-sm focus:outline-none focus:border-supreme-blue font-mono"
              />
            </div>
          </div>

          {/* Short Description */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-supreme-silver mb-1.5">
              Short Summary
            </label>
            <input
              type="text"
              {...register('shortDescription')}
              placeholder="e.g. Zero-maintenance 35Ah car battery with 55 months warranty."
              className="w-full px-3 py-2.5 rounded-lg bg-supreme-surface border border-supreme-border text-white text-xs sm:text-sm focus:outline-none focus:border-supreme-blue"
            />
          </div>

          {/* Full Description */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-supreme-silver mb-1.5">
              Detailed Description <span className="text-supreme-blue">*</span>
            </label>
            <textarea
              rows={4}
              {...register('description')}
              placeholder="Provide comprehensive battery specifications, plate technology, warranty notes and fitment details..."
              className="w-full px-3 py-2.5 rounded-lg bg-supreme-surface border border-supreme-border text-white text-xs sm:text-sm focus:outline-none focus:border-supreme-blue"
            />
            {errors.description && (
              <p className="text-rose-400 text-[11px] mt-1">{errors.description.message}</p>
            )}
          </div>
        </div>

        {/* Technical Specs & Pricing Card */}
        <div className="bg-supreme-charcoal border border-supreme-border rounded-xl p-6 space-y-4">
          <h2 className="text-sm font-bold uppercase tracking-wider text-supreme-blue border-b border-supreme-border pb-2">
            2. Specifications & Dimensions
          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-supreme-silver mb-1.5">
                Capacity (Ah)
              </label>
              <input
                type="text"
                {...register('capacityAh')}
                placeholder="e.g. 35 Ah"
                className="w-full px-3 py-2 rounded-lg bg-supreme-surface border border-supreme-border text-white text-xs focus:outline-none focus:border-supreme-blue"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-supreme-silver mb-1.5">
                Voltage
              </label>
              <input
                type="text"
                {...register('voltage')}
                placeholder="e.g. 12V"
                className="w-full px-3 py-2 rounded-lg bg-supreme-surface border border-supreme-border text-white text-xs focus:outline-none focus:border-supreme-blue"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-supreme-silver mb-1.5">
                Warranty (Mos)
              </label>
              <input
                type="number"
                {...register('warrantyMonths')}
                placeholder="e.g. 48"
                className="w-full px-3 py-2 rounded-lg bg-supreme-surface border border-supreme-border text-white text-xs focus:outline-none focus:border-supreme-blue"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-supreme-silver mb-1.5">
                Optional Price (₹)
              </label>
              <input
                type="number"
                step="0.01"
                {...register('price')}
                placeholder="e.g. 4200"
                className="w-full px-3 py-2 rounded-lg bg-supreme-surface border border-supreme-border text-white text-xs focus:outline-none focus:border-supreme-blue"
              />
            </div>
          </div>

          {/* Dynamic Technical Specs (Key-Value) */}
          <div className="pt-2">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-supreme-silver">
                Detailed Spec Attributes
              </span>
              <button
                type="button"
                onClick={addSpecRow}
                className="inline-flex items-center gap-1 text-[11px] font-bold text-supreme-blue hover:underline"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Attribute</span>
              </button>
            </div>

            <div className="space-y-2">
              {specsList.map((spec, index) => (
                <div key={index} className="flex items-center gap-2">
                  <input
                    type="text"
                    value={spec.key}
                    onChange={(e) => updateSpecRow(index, 'key', e.target.value)}
                    placeholder="Attribute (e.g. polarity)"
                    className="flex-1 px-3 py-1.5 rounded bg-supreme-surface border border-supreme-border text-white text-xs focus:outline-none focus:border-supreme-blue"
                  />
                  <input
                    type="text"
                    value={spec.value}
                    onChange={(e) => updateSpecRow(index, 'value', e.target.value)}
                    placeholder="Value (e.g. Left Positive)"
                    className="flex-1 px-3 py-1.5 rounded bg-supreme-surface border border-supreme-border text-white text-xs focus:outline-none focus:border-supreme-blue"
                  />
                  <button
                    type="button"
                    onClick={() => removeSpecRow(index)}
                    className="p-1.5 rounded text-rose-400 hover:bg-rose-500/20"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Vehicle Compatibility Card */}
        <div className="bg-supreme-charcoal border border-supreme-border rounded-xl p-6 space-y-3">
          <h2 className="text-sm font-bold uppercase tracking-wider text-supreme-blue border-b border-supreme-border pb-2">
            3. Vehicle Compatibility List
          </h2>

          <div className="flex gap-2">
            <input
              type="text"
              value={newVehicleInput}
              onChange={(e) => setNewVehicleInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  addVehicleChip();
                }
              }}
              placeholder="e.g. Honda Activa 6G, Maruti Swift (Petrol)..."
              className="flex-1 px-3 py-2 rounded-lg bg-supreme-surface border border-supreme-border text-white text-xs focus:outline-none focus:border-supreme-blue"
            />
            <button
              type="button"
              onClick={addVehicleChip}
              className="px-4 py-2 rounded-lg bg-supreme-surface hover:bg-supreme-border text-white text-xs font-bold uppercase tracking-wider border border-supreme-border"
            >
              Add Vehicle
            </button>
          </div>

          <div className="flex flex-wrap gap-2 pt-2">
            {compatibilityList.map((veh, i) => (
              <span
                key={i}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-supreme-surface text-supreme-silver border border-supreme-border text-xs"
              >
                <span>{veh}</span>
                <button
                  type="button"
                  onClick={() => removeVehicleChip(i)}
                  className="text-supreme-grey hover:text-rose-400"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </span>
            ))}
          </div>
        </div>

        {/* Image Upload Card */}
        <div className="bg-supreme-charcoal border border-supreme-border rounded-xl p-6 space-y-4">
          <h2 className="text-sm font-bold uppercase tracking-wider text-supreme-blue border-b border-supreme-border pb-2">
            4. Product Image
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-supreme-silver mb-1.5">
                Upload New Image (JPG, PNG, WebP)
              </label>
              <input
                type="file"
                accept="image/png,image/jpeg,image/webp"
                onChange={handleFileUpload}
                disabled={uploadingImage}
                className="block w-full text-xs text-supreme-silver file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-xs file:font-bold file:uppercase file:bg-supreme-blue file:text-white hover:file:bg-supreme-blue-hover file:cursor-pointer"
              />
              {uploadingImage && (
                <p className="text-supreme-blue text-xs mt-1">Uploading image...</p>
              )}
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-supreme-silver mb-1.5">
                Or Image Path / URL
              </label>
              <input
                type="text"
                {...register('imageUrl')}
                className="w-full px-3 py-2 rounded-lg bg-supreme-surface border border-supreme-border text-white text-xs focus:outline-none focus:border-supreme-blue font-mono"
              />
            </div>
          </div>

          {currentImageUrl && (
            <div className="p-3 bg-supreme-surface rounded-lg border border-supreme-border inline-flex items-center gap-3">
              <span className="text-xs text-supreme-grey">Current Image Reference:</span>
              <span className="text-xs text-white font-mono">{currentImageUrl}</span>
            </div>
          )}
        </div>

        {/* Status Toggles Card */}
        <div className="bg-supreme-charcoal border border-supreme-border rounded-xl p-6 space-y-4">
          <h2 className="text-sm font-bold uppercase tracking-wider text-supreme-blue border-b border-supreme-border pb-2">
            5. Availability & Publishing
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <label className="flex items-center gap-3 p-3 rounded-lg bg-supreme-surface border border-supreme-border cursor-pointer">
              <input
                type="checkbox"
                {...register('isAvailable')}
                className="w-4 h-4 rounded text-supreme-blue focus:ring-0 bg-supreme-dark border-supreme-border"
              />
              <span className="text-xs font-bold uppercase tracking-wider text-white">
                In Stock / Available
              </span>
            </label>

            <label className="flex items-center gap-3 p-3 rounded-lg bg-supreme-surface border border-supreme-border cursor-pointer">
              <input
                type="checkbox"
                {...register('isFeatured')}
                className="w-4 h-4 rounded text-supreme-blue focus:ring-0 bg-supreme-dark border-supreme-border"
              />
              <span className="text-xs font-bold uppercase tracking-wider text-white">
                Featured on Homepage
              </span>
            </label>

            <label className="flex items-center gap-3 p-3 rounded-lg bg-supreme-surface border border-supreme-border cursor-pointer">
              <input
                type="checkbox"
                {...register('isPublished')}
                className="w-4 h-4 rounded text-supreme-blue focus:ring-0 bg-supreme-dark border-supreme-border"
              />
              <span className="text-xs font-bold uppercase tracking-wider text-white">
                Published to Public Site
              </span>
            </label>
          </div>
        </div>

        {/* Submit Actions */}
        <div className="flex items-center justify-end gap-3 pt-4">
          <Link
            to="/admin/products"
            className="px-5 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider bg-supreme-surface hover:bg-supreme-border text-supreme-silver border border-supreme-border transition-colors"
          >
            Cancel
          </Link>

          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider bg-supreme-blue hover:bg-supreme-blue-hover text-white transition-all shadow-glow-blue-sm disabled:opacity-50"
          >
            <Save className="w-4 h-4" />
            <span>{isSubmitting ? 'Saving Product...' : isEdit ? 'Update Battery' : 'Create Battery'}</span>
          </button>
        </div>
      </form>
    </div>
  );
};

export default AdminProductForm;
