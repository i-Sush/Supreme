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
        .catch(() => {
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
      <div className="text-center py-20 text-supreme-grey text-xs font-heading uppercase tracking-wider">
        Loading product data...
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-4xl mx-auto pb-16">
      {/* Top Header */}
      <div className="flex items-center justify-between border-b border-[#D5CDC0] pb-6">
        <div className="flex items-center gap-3">
          <Link
            to="/admin/products"
            className="p-2 rounded-xs bg-white border border-[#D5CDC0] text-supreme-grey hover:text-supreme-charcoal transition-colors shadow-sm"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <span className="text-xs font-heading font-bold uppercase tracking-badge text-supreme-copper block">
              Inventory Editor
            </span>
            <h1 className="text-2xl font-heading font-extrabold uppercase text-supreme-charcoal tracking-tight">
              {isEdit ? 'Modify Battery Model' : 'Register New Battery Unit'}
            </h1>
          </div>
        </div>
      </div>

      {serverError && (
        <div className="p-3.5 rounded-xs bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          <span>{serverError}</span>
        </div>
      )}

      {/* Product Form */}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Core Attributes Card */}
        <div className="bg-white border border-[#D5CDC0] rounded-sm p-6 sm:p-7 space-y-4 shadow-sm">
          <h2 className="text-xs font-heading font-bold uppercase tracking-badge text-supreme-copper border-b border-[#EAE4D7] pb-2">
            1. Brand, Model & Descriptions
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Brand */}
            <div>
              <label className="block text-xs font-heading font-bold uppercase tracking-wider text-supreme-charcoal mb-1.5">
                Manufacturer Brand <span className="text-supreme-copper">*</span>
              </label>
              <select
                {...register('brandId')}
                className="w-full px-3 py-2.5 rounded-xs bg-[#FAF7F0] border border-[#D5CDC0] text-supreme-charcoal text-xs sm:text-sm focus:outline-none focus:border-supreme-copper"
              >
                <option value="">Select Brand</option>
                {brands.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.name}
                  </option>
                ))}
              </select>
              {errors.brandId && (
                <p className="text-red-600 text-[11px] mt-1 font-sans">{errors.brandId.message}</p>
              )}
            </div>

            {/* Category */}
            <div>
              <label className="block text-xs font-heading font-bold uppercase tracking-wider text-supreme-charcoal mb-1.5">
                Vehicle Category <span className="text-supreme-copper">*</span>
              </label>
              <select
                {...register('categoryId')}
                className="w-full px-3 py-2.5 rounded-xs bg-[#FAF7F0] border border-[#D5CDC0] text-supreme-charcoal text-xs sm:text-sm focus:outline-none focus:border-supreme-copper"
              >
                <option value="">Select Category</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
              {errors.categoryId && (
                <p className="text-red-600 text-[11px] mt-1 font-sans">{errors.categoryId.message}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Product Name */}
            <div>
              <label className="block text-xs font-heading font-bold uppercase tracking-wider text-supreme-charcoal mb-1.5">
                Battery Name / Model Code <span className="text-supreme-copper">*</span>
              </label>
              <input
                type="text"
                {...register('name')}
                placeholder="e.g. Amaron Hi-Life Flo (BH42B20L)"
                className="w-full px-3 py-2.5 rounded-xs bg-[#FAF7F0] border border-[#D5CDC0] text-supreme-charcoal text-xs sm:text-sm focus:outline-none focus:border-supreme-copper"
              />
              {errors.name && (
                <p className="text-red-600 text-[11px] mt-1 font-sans">{errors.name.message}</p>
              )}
            </div>

            {/* Slug */}
            <div>
              <label className="block text-xs font-heading font-bold uppercase tracking-wider text-supreme-charcoal mb-1.5">
                URL Slug <span className="text-supreme-grey text-[10px] font-normal font-sans">(Auto-generated if blank)</span>
              </label>
              <input
                type="text"
                {...register('slug')}
                placeholder="e.g. amaron-hi-life-flo-bh42b20l"
                className="w-full px-3 py-2.5 rounded-xs bg-[#FAF7F0] border border-[#D5CDC0] text-supreme-charcoal text-xs sm:text-sm focus:outline-none focus:border-supreme-copper font-mono"
              />
            </div>
          </div>

          {/* Short Description */}
          <div>
            <label className="block text-xs font-heading font-bold uppercase tracking-wider text-supreme-charcoal mb-1.5">
              Short Summary
            </label>
            <input
              type="text"
              {...register('shortDescription')}
              placeholder="e.g. Zero-maintenance 35Ah car battery with 55 months warranty."
              className="w-full px-3 py-2.5 rounded-xs bg-[#FAF7F0] border border-[#D5CDC0] text-supreme-charcoal text-xs sm:text-sm focus:outline-none focus:border-supreme-copper"
            />
          </div>

          {/* Full Description */}
          <div>
            <label className="block text-xs font-heading font-bold uppercase tracking-wider text-supreme-charcoal mb-1.5">
              Comprehensive Description <span className="text-supreme-copper">*</span>
            </label>
            <textarea
              rows={4}
              {...register('description')}
              placeholder="Provide comprehensive battery specifications, plate technology, warranty notes and fitment details..."
              className="w-full px-3 py-2.5 rounded-xs bg-[#FAF7F0] border border-[#D5CDC0] text-supreme-charcoal text-xs sm:text-sm focus:outline-none focus:border-supreme-copper"
            />
            {errors.description && (
              <p className="text-red-600 text-[11px] mt-1 font-sans">{errors.description.message}</p>
            )}
          </div>
        </div>

        {/* Technical Specs & Pricing Card */}
        <div className="bg-white border border-[#D5CDC0] rounded-sm p-6 sm:p-7 space-y-4 shadow-sm">
          <h2 className="text-xs font-heading font-bold uppercase tracking-badge text-supreme-copper border-b border-[#EAE4D7] pb-2">
            2. Technical Electrical Ratings & Pricing
          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div>
              <label className="block text-xs font-heading font-bold uppercase tracking-wider text-supreme-charcoal mb-1.5">
                Capacity (Ah)
              </label>
              <input
                type="text"
                {...register('capacityAh')}
                placeholder="e.g. 35 Ah"
                className="w-full px-3 py-2 rounded-xs bg-[#FAF7F0] border border-[#D5CDC0] text-supreme-charcoal text-xs focus:outline-none focus:border-supreme-copper"
              />
            </div>

            <div>
              <label className="block text-xs font-heading font-bold uppercase tracking-wider text-supreme-charcoal mb-1.5">
                Operating Voltage
              </label>
              <input
                type="text"
                {...register('voltage')}
                placeholder="e.g. 12V"
                className="w-full px-3 py-2 rounded-xs bg-[#FAF7F0] border border-[#D5CDC0] text-supreme-charcoal text-xs focus:outline-none focus:border-supreme-copper"
              />
            </div>

            <div>
              <label className="block text-xs font-heading font-bold uppercase tracking-wider text-supreme-charcoal mb-1.5">
                Warranty (Months)
              </label>
              <input
                type="number"
                {...register('warrantyMonths')}
                placeholder="e.g. 48"
                className="w-full px-3 py-2 rounded-xs bg-[#FAF7F0] border border-[#D5CDC0] text-supreme-charcoal text-xs focus:outline-none focus:border-supreme-copper"
              />
            </div>

            <div>
              <label className="block text-xs font-heading font-bold uppercase tracking-wider text-supreme-charcoal mb-1.5">
                Price (₹) <span className="text-[10px] text-supreme-grey font-normal font-sans">(Optional)</span>
              </label>
              <input
                type="number"
                step="0.01"
                {...register('price')}
                placeholder="e.g. 4200"
                className="w-full px-3 py-2 rounded-xs bg-[#FAF7F0] border border-[#D5CDC0] text-supreme-charcoal text-xs focus:outline-none focus:border-supreme-copper"
              />
            </div>
          </div>

          {/* Dynamic Technical Specs (Key-Value) */}
          <div className="pt-2">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-heading font-bold uppercase tracking-wider text-supreme-charcoal">
                Specific Attributes (Key / Value)
              </span>
              <button
                type="button"
                onClick={addSpecRow}
                className="inline-flex items-center gap-1 text-[11px] font-heading font-bold uppercase text-supreme-copper hover:underline"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Row</span>
              </button>
            </div>

            <div className="space-y-2">
              {specsList.map((spec, index) => (
                <div key={index} className="flex items-center gap-2">
                  <input
                    type="text"
                    value={spec.key}
                    onChange={(e) => updateSpecRow(index, 'key', e.target.value)}
                    placeholder="Attribute name (e.g. terminalType)"
                    className="flex-1 px-3 py-1.5 rounded-xs bg-[#FAF7F0] border border-[#D5CDC0] text-supreme-charcoal text-xs focus:outline-none focus:border-supreme-copper"
                  />
                  <input
                    type="text"
                    value={spec.value}
                    onChange={(e) => updateSpecRow(index, 'value', e.target.value)}
                    placeholder="Value (e.g. Standard Left Positive)"
                    className="flex-1 px-3 py-1.5 rounded-xs bg-[#FAF7F0] border border-[#D5CDC0] text-supreme-charcoal text-xs focus:outline-none focus:border-supreme-copper"
                  />
                  <button
                    type="button"
                    onClick={() => removeSpecRow(index)}
                    className="p-1.5 rounded-xs text-red-600 hover:bg-red-50"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Vehicle Compatibility Card */}
        <div className="bg-white border border-[#D5CDC0] rounded-sm p-6 sm:p-7 space-y-3 shadow-sm">
          <h2 className="text-xs font-heading font-bold uppercase tracking-badge text-supreme-copper border-b border-[#EAE4D7] pb-2">
            3. Vehicle Compatibility Tags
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
              className="flex-1 px-3 py-2 rounded-xs bg-[#FAF7F0] border border-[#D5CDC0] text-supreme-charcoal text-xs focus:outline-none focus:border-supreme-copper"
            />
            <button
              type="button"
              onClick={addVehicleChip}
              className="px-4 py-2 rounded-xs bg-supreme-charcoal hover:bg-supreme-copper text-supreme-ivory text-xs font-heading font-bold uppercase tracking-wider transition-colors"
            >
              Add Vehicle
            </button>
          </div>

          <div className="flex flex-wrap gap-2 pt-2">
            {compatibilityList.map((veh, i) => (
              <span
                key={i}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xs bg-[#FAF7F0] text-supreme-charcoal border border-[#D5CDC0] text-xs font-heading font-medium"
              >
                <span>{veh}</span>
                <button
                  type="button"
                  onClick={() => removeVehicleChip(i)}
                  className="text-supreme-grey hover:text-red-600"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </span>
            ))}
          </div>
        </div>

        {/* Image Upload Card */}
        <div className="bg-white border border-[#D5CDC0] rounded-sm p-6 sm:p-7 space-y-4 shadow-sm">
          <h2 className="text-xs font-heading font-bold uppercase tracking-badge text-supreme-copper border-b border-[#EAE4D7] pb-2">
            4. Battery Imagery Reference
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
            <div>
              <label className="block text-xs font-heading font-bold uppercase tracking-wider text-supreme-charcoal mb-1.5">
                Upload New Image File (JPG, PNG, WebP)
              </label>
              <input
                type="file"
                accept="image/png,image/jpeg,image/webp"
                onChange={handleFileUpload}
                disabled={uploadingImage}
                className="block w-full text-xs text-supreme-grey file:mr-4 file:py-2 file:px-4 file:rounded-xs file:border-0 file:text-xs file:font-heading file:font-bold file:uppercase file:bg-supreme-charcoal file:text-supreme-ivory hover:file:bg-supreme-copper file:cursor-pointer transition-colors"
              />
              {uploadingImage && (
                <p className="text-supreme-copper text-xs mt-1 font-heading uppercase">Uploading photograph...</p>
              )}
            </div>

            <div>
              <label className="block text-xs font-heading font-bold uppercase tracking-wider text-supreme-charcoal mb-1.5">
                Or Image Path / Remote URL
              </label>
              <input
                type="text"
                {...register('imageUrl')}
                className="w-full px-3 py-2 rounded-xs bg-[#FAF7F0] border border-[#D5CDC0] text-supreme-charcoal text-xs focus:outline-none focus:border-supreme-copper font-mono"
              />
            </div>
          </div>

          {currentImageUrl && (
            <div className="p-3 bg-[#FAF7F0] rounded-xs border border-[#D5CDC0] inline-flex items-center gap-3">
              <span className="text-xs text-supreme-grey font-heading uppercase">Current Path:</span>
              <span className="text-xs text-supreme-charcoal font-mono truncate max-w-md">{currentImageUrl}</span>
            </div>
          )}
        </div>

        {/* Status Toggles Card */}
        <div className="bg-white border border-[#D5CDC0] rounded-sm p-6 sm:p-7 space-y-4 shadow-sm">
          <h2 className="text-xs font-heading font-bold uppercase tracking-badge text-supreme-copper border-b border-[#EAE4D7] pb-2">
            5. Stock & Presentation Settings
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <label className="flex items-center gap-3 p-3.5 rounded-xs bg-[#FAF7F0] border border-[#D5CDC0] cursor-pointer hover:border-supreme-copper transition-colors">
              <input
                type="checkbox"
                {...register('isAvailable')}
                className="w-4 h-4 rounded text-supreme-copper focus:ring-0"
              />
              <span className="text-xs font-heading font-bold uppercase tracking-wider text-supreme-charcoal">
                Available in Workshop Stock
              </span>
            </label>

            <label className="flex items-center gap-3 p-3.5 rounded-xs bg-[#FAF7F0] border border-[#D5CDC0] cursor-pointer hover:border-supreme-copper transition-colors">
              <input
                type="checkbox"
                {...register('isFeatured')}
                className="w-4 h-4 rounded text-supreme-copper focus:ring-0"
              />
              <span className="text-xs font-heading font-bold uppercase tracking-wider text-supreme-charcoal">
                Featured On Homepage
              </span>
            </label>

            <label className="flex items-center gap-3 p-3.5 rounded-xs bg-[#FAF7F0] border border-[#D5CDC0] cursor-pointer hover:border-supreme-copper transition-colors">
              <input
                type="checkbox"
                {...register('isPublished')}
                className="w-4 h-4 rounded text-supreme-copper focus:ring-0"
              />
              <span className="text-xs font-heading font-bold uppercase tracking-wider text-supreme-charcoal">
                Published to Catalogue
              </span>
            </label>
          </div>
        </div>

        {/* Submit Actions */}
        <div className="flex items-center justify-end gap-3 pt-4">
          <Link
            to="/admin/products"
            className="px-5 py-2.5 rounded-xs text-xs font-heading font-bold uppercase tracking-wider bg-white hover:bg-[#FAF7F0] text-supreme-charcoal border border-[#D5CDC0] transition-colors shadow-sm"
          >
            Cancel
          </Link>

          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xs text-xs font-heading font-bold uppercase tracking-wider bg-supreme-copper hover:bg-supreme-copper-hover text-supreme-ivory transition-colors shadow-copper disabled:opacity-50"
          >
            <Save className="w-4 h-4" />
            <span>{isSubmitting ? 'Saving...' : isEdit ? 'Update Battery Record' : 'Save New Battery'}</span>
          </button>
        </div>
      </form>
    </div>
  );
};

export default AdminProductForm;
