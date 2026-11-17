import { Request, Response, NextFunction } from 'express';
import prisma from '../config/db';
import { removePhysicalFile } from '../middleware/upload';
import { galleryImageSchema } from '../validators/schemas';

// Public: Get published gallery images
export async function getPublicGallery(req: Request, res: Response, next: NextFunction) {
  try {
    const { category } = req.query;

    const where: any = { isPublished: true };
    if (category && typeof category === 'string' && category !== 'All') {
      where.category = category;
    }

    const images = await prisma.galleryImage.findMany({
      where,
      orderBy: [{ sortOrder: 'asc' }, { createdAt: 'desc' }],
    });

    return res.status(200).json({
      success: true,
      data: images,
    });
  } catch (err) {
    next(err);
  }
}

// Admin: Get all gallery images
export async function getAdminGallery(_req: Request, res: Response, next: NextFunction) {
  try {
    const images = await prisma.galleryImage.findMany({
      orderBy: [{ sortOrder: 'asc' }, { createdAt: 'desc' }],
    });

    return res.status(200).json({
      success: true,
      data: images,
    });
  } catch (err) {
    next(err);
  }
}

// Admin: Create / upload gallery image
export async function createGalleryImage(req: Request, res: Response, next: NextFunction) {
  try {
    const data = galleryImageSchema.parse(req.body);

    const image = await prisma.galleryImage.create({
      data: {
        title: data.title,
        description: data.description,
        imageUrl: data.imageUrl,
        category: data.category || 'Workshop',
        isPublished: data.isPublished !== undefined ? data.isPublished : true,
        sortOrder: data.sortOrder || 0,
      },
    });

    return res.status(201).json({
      success: true,
      message: 'Gallery image added successfully.',
      data: image,
    });
  } catch (err) {
    next(err);
  }
}

// Admin: Delete gallery image
export async function deleteGalleryImage(req: Request, res: Response, next: NextFunction) {
  try {
    const { id } = req.params;

    const existing = await prisma.galleryImage.findUnique({ where: { id } });
    if (!existing) {
      return res.status(404).json({ success: false, message: 'Gallery image not found.' });
    }

    // Remove physical file if in /uploads/
    if (existing.imageUrl && existing.imageUrl.includes('/uploads/')) {
      removePhysicalFile(existing.imageUrl);
    }

    await prisma.galleryImage.delete({ where: { id } });

    return res.status(200).json({
      success: true,
      message: 'Gallery image deleted successfully.',
    });
  } catch (err) {
    next(err);
  }
}
