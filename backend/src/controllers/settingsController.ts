import { Request, Response, NextFunction } from 'express';
import prisma from '../config/db';

// Helper to convert array of settings to structured object
function formatSettings(settings: { key: string; value: string; group: string }[]) {
  const result: Record<string, string> = {};
  for (const s of settings) {
    result[s.key] = s.value;
  }
  return result;
}

// Public: Get all public settings and active social links
export async function getPublicSettings(_req: Request, res: Response, next: NextFunction) {
  try {
    const [settingsList, socialLinks] = await Promise.all([
      prisma.businessSetting.findMany(),
      prisma.socialLink.findMany({
        where: { isActive: true },
        orderBy: { sortOrder: 'asc' },
      }),
    ]);

    const settings = formatSettings(settingsList);

    return res.status(200).json({
      success: true,
      data: {
        settings,
        socialLinks,
      },
    });
  } catch (err) {
    next(err);
  }
}

// Admin: Get all settings and all social links
export async function getAdminSettings(_req: Request, res: Response, next: NextFunction) {
  try {
    const [settingsList, socialLinks] = await Promise.all([
      prisma.businessSetting.findMany(),
      prisma.socialLink.findMany({
        orderBy: { sortOrder: 'asc' },
      }),
    ]);

    const settings = formatSettings(settingsList);

    return res.status(200).json({
      success: true,
      data: {
        settings,
        socialLinks,
      },
    });
  } catch (err) {
    next(err);
  }
}

// Admin: Update settings and social links
export async function updateAdminSettings(req: Request, res: Response, next: NextFunction) {
  try {
    const { settings, socialLinks } = req.body;

    if (settings && typeof settings === 'object') {
      const updates = Object.entries(settings).map(([key, value]) => {
        return prisma.businessSetting.upsert({
          where: { key },
          update: { value: String(value ?? '') },
          create: {
            key,
            value: String(value ?? ''),
            group: 'GENERAL',
          },
        });
      });

      await prisma.$transaction(updates);
    }

    if (Array.isArray(socialLinks)) {
      // Synchronize social links
      await prisma.socialLink.deleteMany();
      if (socialLinks.length > 0) {
        await prisma.socialLink.createMany({
          data: socialLinks.map((s: any, idx: number) => ({
            platform: s.platform,
            url: s.url,
            icon: s.icon || s.platform.toLowerCase(),
            isActive: s.isActive !== undefined ? s.isActive : true,
            sortOrder: idx,
          })),
        });
      }
    }

    // Return fresh updated settings
    const [updatedSettingsList, updatedSocialLinks] = await Promise.all([
      prisma.businessSetting.findMany(),
      prisma.socialLink.findMany({ orderBy: { sortOrder: 'asc' } }),
    ]);

    return res.status(200).json({
      success: true,
      message: 'Business settings updated successfully.',
      data: {
        settings: formatSettings(updatedSettingsList),
        socialLinks: updatedSocialLinks,
      },
    });
  } catch (err) {
    next(err);
  }
}
