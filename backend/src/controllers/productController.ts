import { Request, Response, NextFunction } from 'express';
import prisma from '../config/db';
import { slugify } from '../utils/slugify';
import { removePhysicalFile } from '../middleware/upload';
import { productCreateSchema, productUpdateSchema } from '../validators/schemas';

// Public: Get published products with search and filtering
export async function getPublicProducts(req: Request, res: Response, next: NextFunction) {
  try {
    const {
      search,
      brand,
      category,
      available,
      featured,
      page = '1',
      limit = '12',
    } = req.query;

    const pageNum = Math.max(1, parseInt(page as string, 10) || 1);
    const take = Math.min(50, Math.max(1, parseInt(limit as string, 10) || 12));
    const skip = (pageNum - 1) * take;

    const where: any = {
      isPublished: true,
    };

    if (search && typeof search === 'string' && search.trim()) {
      where.OR = [
        { name: { contains: search.trim(), mode: 'insensitive' } },
        { description: { contains: search.trim(), mode: 'insensitive' } },
        { shortDescription: { contains: search.trim(), mode: 'insensitive' } },
      ];
    }

    if (brand && typeof brand === 'string') {
      where.brand = { slug: brand };
    }

    if (category && typeof category === 'string') {
      where.category = { slug: category };
    }

    if (available === 'true') {
      where.isAvailable = true;
    }

    if (featured === 'true') {
      where.isFeatured = true;
    }

    const [total, products] = await Promise.all([
      prisma.product.count({ where }),
      prisma.product.findMany({
        where,
        skip,
        take,
        orderBy: [{ isFeatured: 'desc' }, { createdAt: 'desc' }],
        include: {
          brand: { select: { id: true, name: true, slug: true, logoUrl: true } },
          category: { select: { id: true, name: true, slug: true, icon: true } },
        },
      }),
    ]);

    return res.status(200).json({
      success: true,
      data: {
        products,
        pagination: {
          total,
          page: pageNum,
          limit: take,
          totalPages: Math.ceil(total / take),
        },
      },
    });
  } catch (err) {
    next(err);
  }
}

// Public: Get single product by slug
export async function getProductBySlug(req: Request, res: Response, next: NextFunction) {
  try {
    const { slug } = req.params;

    const product = await prisma.product.findUnique({
      where: { slug },
      include: {
        brand: true,
        category: true,
      },
    });

    if (!product || !product.isPublished) {
      return res.status(404).json({
        success: false,
        message: 'Product not found.',
      });
    }

    // Fetch related products (same category or brand)
    const relatedProducts = await prisma.product.findMany({
      where: {
        isPublished: true,
        id: { not: product.id },
        OR: [
          { categoryId: product.categoryId },
          { brandId: product.brandId },
        ],
      },
      take: 4,
      include: {
        brand: { select: { name: true, slug: true } },
        category: { select: { name: true, slug: true } },
      },
    });

    return res.status(200).json({
      success: true,
      data: {
        product,
        relatedProducts,
      },
    });
  } catch (err) {
    next(err);
  }
}

// Admin: List all products (with pagination & search)
export async function getAdminProducts(req: Request, res: Response, next: NextFunction) {
  try {
    const { search, brandId, categoryId, page = '1', limit = '20' } = req.query;

    const pageNum = Math.max(1, parseInt(page as string, 10) || 1);
    const take = Math.min(100, Math.max(1, parseInt(limit as string, 10) || 20));
    const skip = (pageNum - 1) * take;

    const where: any = {};

    if (search && typeof search === 'string' && search.trim()) {
      where.OR = [
        { name: { contains: search.trim(), mode: 'insensitive' } },
        { slug: { contains: search.trim(), mode: 'insensitive' } },
      ];
    }

    if (brandId && typeof brandId === 'string') {
      where.brandId = brandId;
    }

    if (categoryId && typeof categoryId === 'string') {
      where.categoryId = categoryId;
    }

    const [total, products] = await Promise.all([
      prisma.product.count({ where }),
      prisma.product.findMany({
        where,
        skip,
        take,
        orderBy: { createdAt: 'desc' },
        include: {
          brand: { select: { id: true, name: true } },
          category: { select: { id: true, name: true } },
        },
      }),
    ]);

    return res.status(200).json({
      success: true,
      data: {
        products,
        pagination: {
          total,
          page: pageNum,
          limit: take,
          totalPages: Math.ceil(total / take),
        },
      },
    });
  } catch (err) {
    next(err);
  }
}

// Admin: Get product by ID
export async function getProductById(req: Request, res: Response, next: NextFunction) {
  try {
    const { id } = req.params;

    const product = await prisma.product.findUnique({
      where: { id },
      include: {
        brand: true,
        category: true,
      },
    });

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found.',
      });
    }

    return res.status(200).json({
      success: true,
      data: product,
    });
  } catch (err) {
    next(err);
  }
}

// Admin: Create product
export async function createProduct(req: Request, res: Response, next: NextFunction) {
  try {
    const data = productCreateSchema.parse(req.body);

    const generatedSlug = data.slug && data.slug.trim()
      ? slugify(data.slug)
      : slugify(data.name);

    // Ensure unique slug
    let finalSlug = generatedSlug;
    let counter = 1;
    while (await prisma.product.findUnique({ where: { slug: finalSlug } })) {
      finalSlug = `${generatedSlug}-${counter}`;
      counter++;
    }

    const product = await prisma.product.create({
      data: {
        name: data.name,
        slug: finalSlug,
        description: data.description,
        shortDescription: data.shortDescription,
        brandId: data.brandId,
        categoryId: data.categoryId,
        imageUrl: data.imageUrl,
        galleryImages: data.galleryImages || [],
        specifications: data.specifications || {},
        vehicleCompatibility: data.vehicleCompatibility || [],
        isAvailable: data.isAvailable !== undefined ? data.isAvailable : true,
        isFeatured: data.isFeatured !== undefined ? data.isFeatured : false,
        isPublished: data.isPublished !== undefined ? data.isPublished : true,
        price: data.price !== undefined && data.price !== null ? data.price : null,
        warrantyMonths: data.warrantyMonths,
        capacityAh: data.capacityAh,
        voltage: data.voltage,
      },
      include: {
        brand: true,
        category: true,
      },
    });

    return res.status(201).json({
      success: true,
      message: 'Product created successfully.',
      data: product,
    });
  } catch (err) {
    next(err);
  }
}

// Admin: Update product
export async function updateProduct(req: Request, res: Response, next: NextFunction) {
  try {
    const { id } = req.params;
    const data = productUpdateSchema.parse(req.body);

    const existingProduct = await prisma.product.findUnique({ where: { id } });
    if (!existingProduct) {
      return res.status(404).json({ success: false, message: 'Product not found.' });
    }

    let finalSlug = existingProduct.slug;
    if (data.slug && data.slug !== existingProduct.slug) {
      finalSlug = slugify(data.slug);
      const conflict = await prisma.product.findFirst({
        where: { slug: finalSlug, id: { not: id } },
      });
      if (conflict) {
        finalSlug = `${finalSlug}-${Date.now().toString().slice(-4)}`;
      }
    }

    const updated = await prisma.product.update({
      where: { id },
      data: {
        ...(data.name && { name: data.name }),
        slug: finalSlug,
        ...(data.description && { description: data.description }),
        ...(data.shortDescription !== undefined && { shortDescription: data.shortDescription }),
        ...(data.brandId && { brandId: data.brandId }),
        ...(data.categoryId && { categoryId: data.categoryId }),
        ...(data.imageUrl && { imageUrl: data.imageUrl }),
        ...(data.galleryImages && { galleryImages: data.galleryImages }),
        ...(data.specifications && { specifications: data.specifications }),
        ...(data.vehicleCompatibility && { vehicleCompatibility: data.vehicleCompatibility }),
        ...(data.isAvailable !== undefined && { isAvailable: data.isAvailable }),
        ...(data.isFeatured !== undefined && { isFeatured: data.isFeatured }),
        ...(data.isPublished !== undefined && { isPublished: data.isPublished }),
        ...(data.price !== undefined && { price: data.price }),
        ...(data.warrantyMonths !== undefined && { warrantyMonths: data.warrantyMonths }),
        ...(data.capacityAh !== undefined && { capacityAh: data.capacityAh }),
        ...(data.voltage !== undefined && { voltage: data.voltage }),
      },
      include: {
        brand: true,
        category: true,
      },
    });

    return res.status(200).json({
      success: true,
      message: 'Product updated successfully.',
      data: updated,
    });
  } catch (err) {
    next(err);
  }
}

// Admin: Delete product
export async function deleteProduct(req: Request, res: Response, next: NextFunction) {
  try {
    const { id } = req.params;

    const existing = await prisma.product.findUnique({ where: { id } });
    if (!existing) {
      return res.status(404).json({ success: false, message: 'Product not found.' });
    }

    // Attempt to clean up physical file if it was uploaded
    if (existing.imageUrl && existing.imageUrl.includes('/uploads/')) {
      removePhysicalFile(existing.imageUrl);
    }

    await prisma.product.delete({ where: { id } });

    return res.status(200).json({
      success: true,
      message: 'Product deleted successfully.',
    });
  } catch (err) {
    next(err);
  }
}
