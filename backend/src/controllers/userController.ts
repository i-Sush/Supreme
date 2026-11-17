import { Request, Response, NextFunction } from 'express';
import bcrypt from 'bcryptjs';
import prisma from '../config/db';
import { Role } from '@prisma/client';
import { userCreateSchema, userUpdateSchema } from '../validators/schemas';

// Admin: List all admin users
export async function getAdminUsers(_req: Request, res: Response, next: NextFunction) {
  try {
    const users = await prisma.user.findMany({
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        isActive: true,
        lastLoginAt: true,
        createdAt: true,
      },
      orderBy: { createdAt: 'asc' },
    });

    return res.status(200).json({
      success: true,
      data: users,
    });
  } catch (err) {
    next(err);
  }
}

// SuperAdmin: Create new admin user
export async function createAdminUser(req: Request, res: Response, next: NextFunction) {
  try {
    const data = userCreateSchema.parse(req.body);

    const existing = await prisma.user.findUnique({
      where: { email: data.email.toLowerCase().trim() },
    });

    if (existing) {
      return res.status(409).json({
        success: false,
        message: 'A user with this email address already exists.',
      });
    }

    const passwordHash = await bcrypt.hash(data.password, 10);

    const user = await prisma.user.create({
      data: {
        email: data.email.toLowerCase().trim(),
        passwordHash,
        name: data.name.trim(),
        role: data.role as Role,
        isActive: data.isActive !== undefined ? data.isActive : true,
      },
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        isActive: true,
        createdAt: true,
      },
    });

    return res.status(201).json({
      success: true,
      message: 'Admin user created successfully.',
      data: user,
    });
  } catch (err) {
    next(err);
  }
}

// SuperAdmin: Update admin user
export async function updateAdminUser(req: Request, res: Response, next: NextFunction) {
  try {
    const { id } = req.params;
    const data = userUpdateSchema.parse(req.body);

    const existing = await prisma.user.findUnique({ where: { id } });
    if (!existing) {
      return res.status(404).json({ success: false, message: 'User not found.' });
    }

    // Prevent deactivating own account
    if (req.user?.id === id && data.isActive === false) {
      return res.status(400).json({
        success: false,
        message: 'You cannot deactivate your own account.',
      });
    }

    let passwordHash = undefined;
    if (data.password && data.password.trim()) {
      passwordHash = await bcrypt.hash(data.password, 10);
    }

    const updated = await prisma.user.update({
      where: { id },
      data: {
        ...(data.email && { email: data.email.toLowerCase().trim() }),
        ...(data.name && { name: data.name.trim() }),
        ...(passwordHash && { passwordHash }),
        ...(data.role && { role: data.role as Role }),
        ...(data.isActive !== undefined && { isActive: data.isActive }),
      },
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        isActive: true,
        updatedAt: true,
      },
    });

    return res.status(200).json({
      success: true,
      message: 'Admin user updated successfully.',
      data: updated,
    });
  } catch (err) {
    next(err);
  }
}

// SuperAdmin: Delete admin user
export async function deleteAdminUser(req: Request, res: Response, next: NextFunction) {
  try {
    const { id } = req.params;

    if (req.user?.id === id) {
      return res.status(400).json({
        success: false,
        message: 'You cannot delete your own account.',
      });
    }

    // Ensure at least one active superadmin remains
    const superAdminCount = await prisma.user.count({
      where: { role: Role.SUPERADMIN, isActive: true },
    });

    const targetUser = await prisma.user.findUnique({ where: { id } });
    if (targetUser?.role === Role.SUPERADMIN && superAdminCount <= 1) {
      return res.status(400).json({
        success: false,
        message: 'Cannot delete the only remaining active Super Admin account.',
      });
    }

    await prisma.user.delete({ where: { id } });

    return res.status(200).json({
      success: true,
      message: 'Admin user deleted successfully.',
    });
  } catch (err) {
    next(err);
  }
}
