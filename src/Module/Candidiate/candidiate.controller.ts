import Candidate from './candidiate.model';
import { Request, Response } from 'express';

export const createCandidate = async (req: Request, res: Response) => {
  try {
    console.log('Incoming candidate data:', req.body); // Log frontend data
    console.log('Incoming file:', req.file); // Log file data

    // Validate required fields
    const requiredFields = ['fullName', 'email', 'phoneNumber', 'position', 'experience', 'resume'];
    for (const field of requiredFields) {
      if (!req.body[field]) {
        return res.status(400).json({ error: `Missing required field: ${field}` });
      }
    }

    // Create candidate
    const candidate = await Candidate.create({
      fullName: req.body.fullName,
      email: req.body.email,
      phoneNumber: req.body.phoneNumber,
      position: req.body.position,
      experience: req.body.experience,
      resume: req.body.resume
    });
    res.status(201).json(candidate);
  } catch (error: any) {
    console.error('Error creating candidate:', error);
    res.status(500).json({ error: error.message });
  }
};

export const getCandidates = async (_req: Request, res: Response) => {
  try {
    const candidates = await Candidate.find();
    res.json(candidates);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const getCandidateById = async (req: Request, res: Response) => {
  try {
    const candidate = await Candidate.findById(req.params.id);
    if (!candidate) return res.status(404).json({ error: 'Candidate not found' });
    res.json(candidate);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};

export const updateCandidate = async (req: Request, res: Response) => {
  try { 
    if (req.body.status === 'Selected') {
      req.body.dateJoining = new Date();
    }
    const candidate = await Candidate.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!candidate) {
      return res.status(404).json({ error: 'Candidate not found' });
    }
    res.json(candidate);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
};

export const deleteCandidate = async (req: Request, res: Response) => {
  try {
    const candidate = await Candidate.findByIdAndDelete(req.params.id);
    if (!candidate) return res.status(404).json({ error: 'Candidate not found' });
    res.json({ message: 'Candidate deleted' });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};
export const downloadCandidateResume = async (req: Request, res: Response) => {
  try {
    const candidate = await Candidate.findById(req.params.id);
    if (!candidate || !candidate.resume) {
      return res.status(404).json({ error: 'Resume not found' });
    }
    const originalUrl = candidate.resume;
    const downloadUrl = originalUrl.replace('/upload/', '/upload/fl_attachment/');
    res.redirect(downloadUrl);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
};


