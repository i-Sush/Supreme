import { Request, Response, NextFunction } from 'express';
import { uploadSingleImage, uploadMultipleImages, removePhysicalFile } from '../middleware/upload';

export function handleSingleUpload(req: Request, res: Response, next: NextFunction) {
  uploadSingleImage(req, res, (err) => {
    if (err) {
      return res.status(400).json({
        success: false,
        message: err.message || 'Image upload failed',
      });
    }

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'No image file was provided.',
      });
    }

    const fileUrl = `/uploads/${req.file.filename}`;

    return res.status(200).json({
      success: true,
      message: 'Image uploaded successfully.',
      data: {
        filename: req.file.filename,
        originalName: req.file.originalname,
        size: req.file.size,
        mimetype: req.file.mimetype,
        url: fileUrl,
      },
    });
  });
}

export function handleMultipleUpload(req: Request, res: Response, next: NextFunction) {
  uploadMultipleImages(req, res, (err) => {
    if (err) {
      return res.status(400).json({
        success: false,
        message: err.message || 'Image upload failed',
      });
    }

    const files = req.files as Express.Multer.File[];
    if (!files || files.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'No image files were provided.',
      });
    }

    const uploaded = files.map((f) => ({
      filename: f.filename,
      originalName: f.originalname,
      size: f.size,
      mimetype: f.mimetype,
      url: `/uploads/${f.filename}`,
    }));

    return res.status(200).json({
      success: true,
      message: 'Images uploaded successfully.',
      data: uploaded,
    });
  });
}

export function deletePhysicalUpload(req: Request, res: Response) {
  const { path: filePath } = req.body;

  if (!filePath) {
    return res.status(400).json({
      success: false,
      message: 'File path is required.',
    });
  }

  const removed = removePhysicalFile(filePath);

  return res.status(200).json({
    success: true,
    message: removed ? 'File removed from storage.' : 'File not found or already deleted.',
  });
}
