import { Request, Response, NextFunction } from 'express';
import prisma from '../config/db';
import { slugify } from '../utils/slugify';
import { brandSchema } from '../validators/schemas';

// Public: Get all active brands
export async function getPublicBrands(_req: Request, res: Response, next: NextFunction) {
  try {
    const brands = await prisma.brand.findMany({
      where: { isActive: true },
      orderBy: { sortOrder: 'asc' },
      include: {
        _count: {
          select: { products: { where: { isPublished: true } } },
        },
      },
    });

    return res.status(200).json({
      success: true,
      data: brands,
    });
  } catch (err) {
    next(err);
  }
}

// Admin: Get all brands (including inactive)
export async function getAdminBrands(_req: Request, res: Response, next: NextFunction) {
  try {
    const brands = await prisma.brand.findMany({
      orderBy: { sortOrder: 'asc' },
      include: {
        _count: { select: { products: true } },
      },
    });

    return res.status(200).json({
      success: true,
      data: brands,
    });
  } catch (err) {
    next(err);
  }
}

// Admin: Create brand
export async function createBrand(req: Request, res: Response, next: NextFunction) {
  try {
    const data = brandSchema.parse(req.body);
    const slug = data.slug && data.slug.trim() ? slugify(data.slug) : slugify(data.name);

    const brand = await prisma.brand.create({
      data: {
        name: data.name,
        slug,
        description: data.description,
        logoUrl: data.logoUrl,
        websiteUrl: data.websiteUrl,
        isActive: data.isActive !== undefined ? data.isActive : true,
        sortOrder: data.sortOrder || 0,
      },
    });

    return res.status(201).json({
      success: true,
      message: 'Brand created successfully.',
      data: brand,
    });
  } catch (err) {
    next(err);
  }
}

// Admin: Update brand
export async function updateBrand(req: Request, res: Response, next: NextFunction) {
  try {
    const { id } = req.params;
    const data = brandSchema.parse(req.body);
    const slug = data.slug && data.slug.trim() ? slugify(data.slug) : slugify(data.name);

    const updated = await prisma.brand.update({
      where: { id },
      data: {
        name: data.name,
        slug,
        description: data.description,
        logoUrl: data.logoUrl,
        websiteUrl: data.websiteUrl,
        isActive: data.isActive,
        sortOrder: data.sortOrder,
      },
    });

    return res.status(200).json({
      success: true,
      message: 'Brand updated successfully.',
      data: updated,
    });
  } catch (err) {
    next(err);
  }
}

// Admin: Delete brand
export async function deleteBrand(req: Request, res: Response, next: NextFunction) {
  try {
    const { id } = req.params;

    // Check if products exist for this brand
    const count = await prisma.product.count({ where: { brandId: id } });
    if (count > 0) {
      return res.status(400).json({
        success: false,
        message: `Cannot delete brand with ${count} existing products. Reassign or delete those products first.`,
      });
    }

    await prisma.brand.delete({ where: { id } });

    return res.status(200).json({
      success: true,
      message: 'Brand deleted successfully.',
    });
  } catch (err) {
    next(err);
  }
}
