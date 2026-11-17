import { Request, Response, NextFunction } from 'express';
import prisma from '../config/db';
import { slugify } from '../utils/slugify';
import { serviceSchema } from '../validators/schemas';

// Public: Get all published services
export async function getPublicServices(_req: Request, res: Response, next: NextFunction) {
  try {
    const services = await prisma.service.findMany({
      where: { isPublished: true },
      orderBy: [{ sortOrder: 'asc' }, { createdAt: 'asc' }],
    });

    return res.status(200).json({
      success: true,
      data: services,
    });
  } catch (err) {
    next(err);
  }
}

// Public: Get service by slug
export async function getServiceBySlug(req: Request, res: Response, next: NextFunction) {
  try {
    const { slug } = req.params;

    const service = await prisma.service.findUnique({
      where: { slug },
    });

    if (!service || !service.isPublished) {
      return res.status(404).json({
        success: false,
        message: 'Service not found.',
      });
    }

    return res.status(200).json({
      success: true,
      data: service,
    });
  } catch (err) {
    next(err);
  }
}

// Admin: Get all services
export async function getAdminServices(_req: Request, res: Response, next: NextFunction) {
  try {
    const services = await prisma.service.findMany({
      orderBy: [{ sortOrder: 'asc' }, { createdAt: 'desc' }],
    });

    return res.status(200).json({
      success: true,
      data: services,
    });
  } catch (err) {
    next(err);
  }
}

// Admin: Create service
export async function createService(req: Request, res: Response, next: NextFunction) {
  try {
    const data = serviceSchema.parse(req.body);
    const slug = data.slug && data.slug.trim() ? slugify(data.slug) : slugify(data.name);

    let finalSlug = slug;
    let counter = 1;
    while (await prisma.service.findUnique({ where: { slug: finalSlug } })) {
      finalSlug = `${slug}-${counter}`;
      counter++;
    }

    const service = await prisma.service.create({
      data: {
        name: data.name,
        slug: finalSlug,
        category: data.category,
        description: data.description,
        shortDescription: data.shortDescription,
        icon: data.icon,
        imageUrl: data.imageUrl,
        isFeatured: data.isFeatured !== undefined ? data.isFeatured : false,
        isPublished: data.isPublished !== undefined ? data.isPublished : true,
        sortOrder: data.sortOrder || 0,
      },
    });

    return res.status(201).json({
      success: true,
      message: 'Service created successfully.',
      data: service,
    });
  } catch (err) {
    next(err);
  }
}

// Admin: Update service
export async function updateService(req: Request, res: Response, next: NextFunction) {
  try {
    const { id } = req.params;
    const data = serviceSchema.parse(req.body);

    const existing = await prisma.service.findUnique({ where: { id } });
    if (!existing) {
      return res.status(404).json({ success: false, message: 'Service not found.' });
    }

    let finalSlug = existing.slug;
    if (data.slug && data.slug !== existing.slug) {
      finalSlug = slugify(data.slug);
      const conflict = await prisma.service.findFirst({
        where: { slug: finalSlug, id: { not: id } },
      });
      if (conflict) {
        finalSlug = `${finalSlug}-${Date.now().toString().slice(-4)}`;
      }
    }

    const updated = await prisma.service.update({
      where: { id },
      data: {
        name: data.name,
        slug: finalSlug,
        category: data.category,
        description: data.description,
        shortDescription: data.shortDescription,
        icon: data.icon,
        imageUrl: data.imageUrl,
        isFeatured: data.isFeatured,
        isPublished: data.isPublished,
        sortOrder: data.sortOrder,
      },
    });

    return res.status(200).json({
      success: true,
      message: 'Service updated successfully.',
      data: updated,
    });
  } catch (err) {
    next(err);
  }
}

// Admin: Delete service
export async function deleteService(req: Request, res: Response, next: NextFunction) {
  try {
    const { id } = req.params;

    await prisma.service.delete({ where: { id } });

    return res.status(200).json({
      success: true,
      message: 'Service deleted successfully.',
    });
  } catch (err) {
    next(err);
  }
}
