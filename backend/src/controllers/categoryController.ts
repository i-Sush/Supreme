import { Request, Response, NextFunction } from 'express';
import prisma from '../config/db';
import { slugify } from '../utils/slugify';
import { categorySchema } from '../validators/schemas';

// Public: Get all active categories
export async function getPublicCategories(_req: Request, res: Response, next: NextFunction) {
  try {
    const categories = await prisma.category.findMany({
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
      data: categories,
    });
  } catch (err) {
    next(err);
  }
}

// Admin: Get all categories
export async function getAdminCategories(_req: Request, res: Response, next: NextFunction) {
  try {
    const categories = await prisma.category.findMany({
      orderBy: { sortOrder: 'asc' },
      include: {
        _count: { select: { products: true } },
      },
    });

    return res.status(200).json({
      success: true,
      data: categories,
    });
  } catch (err) {
    next(err);
  }
}

// Admin: Create category
export async function createCategory(req: Request, res: Response, next: NextFunction) {
  try {
    const data = categorySchema.parse(req.body);
    const slug = data.slug && data.slug.trim() ? slugify(data.slug) : slugify(data.name);

    const category = await prisma.category.create({
      data: {
        name: data.name,
        slug,
        description: data.description,
        icon: data.icon,
        isActive: data.isActive !== undefined ? data.isActive : true,
        sortOrder: data.sortOrder || 0,
      },
    });

    return res.status(201).json({
      success: true,
      message: 'Category created successfully.',
      data: category,
    });
  } catch (err) {
    next(err);
  }
}

// Admin: Update category
export async function updateCategory(req: Request, res: Response, next: NextFunction) {
  try {
    const { id } = req.params;
    const data = categorySchema.parse(req.body);
    const slug = data.slug && data.slug.trim() ? slugify(data.slug) : slugify(data.name);

    const updated = await prisma.category.update({
      where: { id },
      data: {
        name: data.name,
        slug,
        description: data.description,
        icon: data.icon,
        isActive: data.isActive,
        sortOrder: data.sortOrder,
      },
    });

    return res.status(200).json({
      success: true,
      message: 'Category updated successfully.',
      data: updated,
    });
  } catch (err) {
    next(err);
  }
}

// Admin: Delete category
export async function deleteCategory(req: Request, res: Response, next: NextFunction) {
  try {
    const { id } = req.params;

    const count = await prisma.product.count({ where: { categoryId: id } });
    if (count > 0) {
      return res.status(400).json({
        success: false,
        message: `Cannot delete category with ${count} existing products. Reassign or delete those products first.`,
      });
    }

    await prisma.category.delete({ where: { id } });

    return res.status(200).json({
      success: true,
      message: 'Category deleted successfully.',
    });
  } catch (err) {
    next(err);
  }
}
