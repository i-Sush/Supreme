import { Request, Response, NextFunction } from 'express';
import prisma from '../config/db';
import { EnquiryStatus } from '@prisma/client';

export async function getDashboardStats(
  _req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const [
      totalProducts,
      totalServices,
      totalEnquiries,
      pendingEnquiries,
      totalBrands,
      totalCategories,
      recentEnquiries,
      recentProducts,
    ] = await Promise.all([
      prisma.product.count(),
      prisma.service.count(),
      prisma.enquiry.count(),
      prisma.enquiry.count({ where: { status: EnquiryStatus.PENDING } }),
      prisma.brand.count({ where: { isActive: true } }),
      prisma.category.count({ where: { isActive: true } }),
      prisma.enquiry.findMany({
        take: 5,
        orderBy: { createdAt: 'desc' },
      }),
      prisma.product.findMany({
        take: 5,
        orderBy: { createdAt: 'desc' },
        include: {
          brand: { select: { name: true } },
          category: { select: { name: true } },
        },
      }),
    ]);

    return res.status(200).json({
      success: true,
      data: {
        counts: {
          totalProducts,
          totalServices,
          totalEnquiries,
          pendingEnquiries,
          totalBrands,
          totalCategories,
        },
        recentEnquiries,
        recentProducts,
      },
    });
  } catch (err) {
    next(err);
  }
}
