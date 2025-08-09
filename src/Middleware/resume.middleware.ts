import multer from 'multer';
import { v2 as cloudinary } from 'cloudinary';
import { Request, Response, NextFunction } from 'express';
import streamifier from 'streamifier';

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const storage = multer.memoryStorage();
const upload = multer({ storage });

export const uploadResume = upload.single('resume');

export const cloudinaryUpload = async (req: Request, res: Response, next: NextFunction) => {
  if (!req.file) return next();

  try {
    const stream = cloudinary.uploader.upload_stream(
      { folder: 'resumes' },
      (error, result) => {
        if (error) return res.status(500).json({ error: error.message });
        req.body.resume = result?.secure_url;
        next();
      }
    );
    streamifier.createReadStream(req.file.buffer).pipe(stream);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
};
