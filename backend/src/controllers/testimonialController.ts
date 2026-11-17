import { Request, Response, NextFunction } from 'express';
import prisma from '../config/db';
import { testimonialSchema } from '../validators/schemas';

// Public: Get published testimonials
export async function getPublicTestimonials(_req: Request, res: Response, next: NextFunction) {
  try {
    const testimonials = await prisma.testimonial.findMany({
      where: { isPublished: true },
      orderBy: { createdAt: 'desc' },
    });

    return res.status(200).json({
      success: true,
      data: testimonials,
    });
  } catch (err) {
    next(err);
  }
}

// Admin: Get all testimonials
export async function getAdminTestimonials(_req: Request, res: Response, next: NextFunction) {
  try {
    const testimonials = await prisma.testimonial.findMany({
      orderBy: { createdAt: 'desc' },
    });

    return res.status(200).json({
      success: true,
      data: testimonials,
    });
  } catch (err) {
    next(err);
  }
}

// Admin: Create testimonial
export async function createTestimonial(req: Request, res: Response, next: NextFunction) {
  try {
    const data = testimonialSchema.parse(req.body);

    const testimonial = await prisma.testimonial.create({
      data: {
        customerName: data.customerName,
        customerDesignation: data.customerDesignation,
        rating: data.rating,
        content: data.content,
        vehicleOrBatteryModel: data.vehicleOrBatteryModel,
        isPublished: data.isPublished !== undefined ? data.isPublished : true,
      },
    });

    return res.status(201).json({
      success: true,
      message: 'Testimonial created successfully.',
      data: testimonial,
    });
  } catch (err) {
    next(err);
  }
}

// Admin: Update testimonial
export async function updateTestimonial(req: Request, res: Response, next: NextFunction) {
  try {
    const { id } = req.params;
    const data = testimonialSchema.parse(req.body);

    const updated = await prisma.testimonial.update({
      where: { id },
      data: {
        customerName: data.customerName,
        customerDesignation: data.customerDesignation,
        rating: data.rating,
        content: data.content,
        vehicleOrBatteryModel: data.vehicleOrBatteryModel,
        isPublished: data.isPublished,
      },
    });

    return res.status(200).json({
      success: true,
      message: 'Testimonial updated successfully.',
      data: updated,
    });
  } catch (err) {
    next(err);
  }
}

// Admin: Delete testimonial
export async function deleteTestimonial(req: Request, res: Response, next: NextFunction) {
  try {
    const { id } = req.params;

    await prisma.testimonial.delete({ where: { id } });

    return res.status(200).json({
      success: true,
      message: 'Testimonial deleted successfully.',
    });
  } catch (err) {
    next(err);
  }
}
