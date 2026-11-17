import { Request, Response, NextFunction } from 'express';
import prisma from '../config/db';
import { EnquiryStatus } from '@prisma/client';
import { enquiryCreateSchema, enquiryUpdateStatusSchema } from '../validators/schemas';

// Public: Submit enquiry
export async function createEnquiry(req: Request, res: Response, next: NextFunction) {
  try {
    const data = enquiryCreateSchema.parse(req.body);

    const enquiry = await prisma.enquiry.create({
      data: {
        customerName: data.customerName.trim(),
        phone: data.phone.trim(),
        email: data.email ? data.email.trim() : null,
        serviceInterested: data.serviceInterested || null,
        vehicleType: data.vehicleType || null,
        message: data.message.trim(),
        status: EnquiryStatus.PENDING,
      },
    });

    return res.status(201).json({
      success: true,
      message: 'Thank you! Your enquiry has been received. Our team at Supreme Batteries will get back to you shortly.',
      data: {
        id: enquiry.id,
        createdAt: enquiry.createdAt,
      },
    });
  } catch (err) {
    next(err);
  }
}

// Admin: Get all enquiries with filtering & pagination
export async function getAdminEnquiries(req: Request, res: Response, next: NextFunction) {
  try {
    const { status, search, page = '1', limit = '20' } = req.query;

    const pageNum = Math.max(1, parseInt(page as string, 10) || 1);
    const take = Math.min(100, Math.max(1, parseInt(limit as string, 10) || 20));
    const skip = (pageNum - 1) * take;

    const where: any = {};

    if (status && Object.values(EnquiryStatus).includes(status as EnquiryStatus)) {
      where.status = status as EnquiryStatus;
    }

    if (search && typeof search === 'string' && search.trim()) {
      where.OR = [
        { customerName: { contains: search.trim(), mode: 'insensitive' } },
        { phone: { contains: search.trim(), mode: 'insensitive' } },
        { email: { contains: search.trim(), mode: 'insensitive' } },
        { message: { contains: search.trim(), mode: 'insensitive' } },
      ];
    }

    const [total, enquiries] = await Promise.all([
      prisma.enquiry.count({ where }),
      prisma.enquiry.findMany({
        where,
        skip,
        take,
        orderBy: { createdAt: 'desc' },
      }),
    ]);

    return res.status(200).json({
      success: true,
      data: {
        enquiries,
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

// Admin: Get enquiry by ID
export async function getEnquiryById(req: Request, res: Response, next: NextFunction) {
  try {
    const { id } = req.params;

    const enquiry = await prisma.enquiry.findUnique({
      where: { id },
    });

    if (!enquiry) {
      return res.status(404).json({
        success: false,
        message: 'Enquiry not found.',
      });
    }

    return res.status(200).json({
      success: true,
      data: enquiry,
    });
  } catch (err) {
    next(err);
  }
}

// Admin: Update enquiry status & admin notes
export async function updateEnquiryStatus(req: Request, res: Response, next: NextFunction) {
  try {
    const { id } = req.params;
    const data = enquiryUpdateStatusSchema.parse(req.body);

    const existing = await prisma.enquiry.findUnique({ where: { id } });
    if (!existing) {
      return res.status(404).json({ success: false, message: 'Enquiry not found.' });
    }

    const updated = await prisma.enquiry.update({
      where: { id },
      data: {
        status: data.status,
        ...(data.adminNotes !== undefined && { adminNotes: data.adminNotes }),
      },
    });

    return res.status(200).json({
      success: true,
      message: 'Enquiry status updated successfully.',
      data: updated,
    });
  } catch (err) {
    next(err);
  }
}

// Admin: Delete enquiry
export async function deleteEnquiry(req: Request, res: Response, next: NextFunction) {
  try {
    const { id } = req.params;

    await prisma.enquiry.delete({ where: { id } });

    return res.status(200).json({
      success: true,
      message: 'Enquiry deleted successfully.',
    });
  } catch (err) {
    next(err);
  }
}
