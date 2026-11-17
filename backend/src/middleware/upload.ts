import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { Request } from 'express';
import { ENV } from '../config/env';

// Ensure upload directory exists
const uploadDir = path.resolve(process.cwd(), ENV.UPLOAD_DIR);
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// Storage configuration
const storage = multer.diskStorage({
  destination: (_req, _file, cb) => {
    cb(null, uploadDir);
  },
  filename: (_req, file, cb) => {
    // Generate safe unique filename
    const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
    const ext = path.extname(file.originalname).toLowerCase();
    const baseName = path
      .basename(file.originalname, ext)
      .replace(/[^a-zA-Z0-9_-]/g, '')
      .substring(0, 40);
    cb(null, `${baseName || 'upload'}-${uniqueSuffix}${ext}`);
  },
});

// File filter for safe images only: JPG, JPEG, PNG, WEBP
const fileFilter = (
  _req: Request,
  file: Express.Multer.File,
  cb: multer.FileFilterCallback
) => {
  const allowedMimeTypes = [
    'image/jpeg',
    'image/jpg',
    'image/png',
    'image/webp',
  ];
  const allowedExtensions = ['.jpg', '.jpeg', '.png', '.webp'];

  const ext = path.extname(file.originalname).toLowerCase();

  if (allowedMimeTypes.includes(file.mimetype) && allowedExtensions.includes(ext)) {
    cb(null, true);
  } else {
    cb(
      new Error(
        'Invalid file type. Only JPG, JPEG, PNG, and WebP images are permitted.'
      )
    );
  }
};

export const uploadSingleImage = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: ENV.MAX_FILE_SIZE, // 5MB
    files: 1,
  },
}).single('image');

export const uploadMultipleImages = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: ENV.MAX_FILE_SIZE,
    files: 6,
  },
}).array('images', 6);

// Helper to safely delete physical file from uploads folder
export function removePhysicalFile(relativeOrAbsoluteUrl: string | null | undefined): boolean {
  if (!relativeOrAbsoluteUrl) return false;

  try {
    // If it's a URL path like /uploads/filename.jpg, extract the basename
    let filename = relativeOrAbsoluteUrl;
    if (filename.includes('/uploads/')) {
      filename = filename.split('/uploads/')[1];
    } else if (filename.includes('\\uploads\\')) {
      filename = filename.split('\\uploads\\')[1];
    } else {
      filename = path.basename(filename);
    }

    const filePath = path.join(uploadDir, filename);
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
      return true;
    }
  } catch (err) {
    console.error('Failed to unlink physical file:', relativeOrAbsoluteUrl, err);
  }
  return false;
}
