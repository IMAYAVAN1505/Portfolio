import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import Profile from '../models/Profile.js';
import Education from '../models/Education.js';
import Skill from '../models/Skill.js';
import Experience from '../models/Experience.js';
import Project from '../models/Project.js';
import Certificate from '../models/Certificate.js';
import Achievement from '../models/Achievement.js';
import Testimonial from '../models/Testimonial.js';
import { getOptimizedImageUrl } from '../config/cloudinary.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const uploadsDir = path.join(__dirname, '..', 'uploads');

const withOptimizedImage = (doc, field = 'image', options = {}) => {
  const obj = doc.toObject ? doc.toObject() : { ...doc };
  if (obj[field]) {
    obj[field] = {
      ...obj[field],
      url: getOptimizedImageUrl(obj[field], options),
    };
  }
  return obj;
};

// Generic CRUD factory to avoid duplicating create/update/delete across collections
const createHandler = (Model, label) => async (req, res, next) => {
  try {
    const created = await Model.create(req.body);
    res.status(201).json({ success: true, message: `${label} created.`, data: created });
  } catch (error) {
    next(error);
  }
};

const updateHandler = (Model, label) => async (req, res, next) => {
  try {
    const updated = await Model.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!updated) {
      res.status(404);
      throw new Error(`${label} not found.`);
    }
    res.status(200).json({ success: true, message: `${label} updated.`, data: updated });
  } catch (error) {
    next(error);
  }
};

const deleteHandler = (Model, label) => async (req, res, next) => {
  try {
    const deleted = await Model.findByIdAndDelete(req.params.id);
    if (!deleted) {
      res.status(404);
      throw new Error(`${label} not found.`);
    }
    res.status(200).json({ success: true, message: `${label} deleted.`, data: { id: req.params.id } });
  } catch (error) {
    next(error);
  }
};

// Profile
export const getProfile = async (req, res, next) => {
  try {
    const profile = await Profile.findOne().sort({ createdAt: -1 });
    if (!profile) {
      res.status(404);
      throw new Error('Portfolio profile not found. Please run the database seed script.');
    }

    const formatted = withOptimizedImage(profile, 'profileImage', {
      width: 720,
      height: 720,
      crop: 'fill',
      gravity: 'face',
    });

    res.status(200).json({ success: true, data: formatted });
  } catch (error) {
    next(error);
  }
};

export const updateProfile = async (req, res, next) => {
  try {
    const existing = await Profile.findOne().sort({ createdAt: -1 });
    if (!existing) {
      const created = await Profile.create(req.body);
      return res.status(200).json({ success: true, message: 'Profile created.', data: created });
    }

    const updated = await Profile.findByIdAndUpdate(existing._id, req.body, {
      new: true,
      runValidators: true,
    });
    return res.status(200).json({ success: true, message: 'Profile updated successfully.', data: updated });
  } catch (error) {
    return next(error);
  }
};

// Resume PDF upload (base64 JSON) -> saved to /uploads/ and updates profile.resumeUrl
export const uploadResume = async (req, res, next) => {
  try {
    const { fileName, base64Data } = req.body || {};
    if (!base64Data || typeof base64Data !== 'string') {
      res.status(400);
      throw new Error('No resume file data provided.');
    }

    const cleanBase64 = base64Data.includes(',') ? base64Data.split(',')[1] : base64Data;
    const buffer = Buffer.from(cleanBase64, 'base64');

    if (buffer.length > 8 * 1024 * 1024) {
      res.status(400);
      throw new Error('Resume file must be smaller than 8 MB.');
    }

    if (!fs.existsSync(uploadsDir)) {
      fs.mkdirSync(uploadsDir, { recursive: true });
    }

    const safeName = (fileName || 'resume.pdf').replace(/[^a-zA-Z0-9._-]/g, '_');
    const finalName = `${Date.now()}_${safeName}`;
    fs.writeFileSync(path.join(uploadsDir, finalName), buffer);

    const resumeUrl = `/uploads/${finalName}`;
    const existing = await Profile.findOne().sort({ createdAt: -1 });
    if (existing) {
      existing.resumeUrl = resumeUrl;
      await existing.save();
    }

    res.status(200).json({
      success: true,
      message: 'Resume uploaded and updated.',
      data: { resumeUrl },
    });
  } catch (error) {
    next(error);
  }
};

// Image upload (base64 JSON) -> saved to /uploads/ and optionally updates profile.profileImage
export const uploadImage = async (req, res, next) => {
  try {
    const { fileName, base64Data, target } = req.body || {};
    if (!base64Data || typeof base64Data !== 'string') {
      res.status(400);
      throw new Error('No image file data provided.');
    }

    const mimeMatch = base64Data.match(/^data:(image\/[a-zA-Z0-9+.-]+);base64,/);
    const allowedMimes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/gif'];
    if (mimeMatch && !allowedMimes.includes(mimeMatch[1].toLowerCase())) {
      res.status(400);
      throw new Error('Unsupported image format. Please use JPG, PNG, WebP, or GIF.');
    }

    const cleanBase64 = base64Data.includes(',') ? base64Data.split(',')[1] : base64Data;
    const buffer = Buffer.from(cleanBase64, 'base64');

    if (buffer.length > 8 * 1024 * 1024) {
      res.status(400);
      throw new Error('Image file must be smaller than 8 MB.');
    }

    if (!fs.existsSync(uploadsDir)) {
      fs.mkdirSync(uploadsDir, { recursive: true });
    }

    const extFromMime = mimeMatch ? mimeMatch[1].split('/')[1].replace('jpeg', 'jpg') : 'jpg';
    const rawName = (fileName || `image.${extFromMime}`).replace(/[^a-zA-Z0-9._-]/g, '_');
    const finalName = `${Date.now()}_${rawName}`;
    fs.writeFileSync(path.join(uploadsDir, finalName), buffer);

    const imageUrl = `/uploads/${finalName}`;
    if (target === 'profile') {
      const existing = await Profile.findOne().sort({ createdAt: -1 });
      if (existing) {
        existing.profileImage = { url: imageUrl, publicId: '' };
        await existing.save();
      }
    }

    res.status(200).json({
      success: true,
      message: 'Image uploaded and updated.',
      data: { imageUrl },
    });
  } catch (error) {
    next(error);
  }
};

// Education
export const getEducation = async (req, res, next) => {
  try {
    const education = await Education.find().sort({ order: 1, startYear: -1 });
    res.status(200).json({ success: true, count: education.length, data: education });
  } catch (error) {
    next(error);
  }
};
export const createEducation = createHandler(Education, 'Education');
export const updateEducation = updateHandler(Education, 'Education');
export const deleteEducation = deleteHandler(Education, 'Education');

// Skills
export const getSkills = async (req, res, next) => {
  try {
    const skills = await Skill.find().sort({ order: 1, proficiency: -1 });
    res.status(200).json({ success: true, count: skills.length, data: skills });
  } catch (error) {
    next(error);
  }
};
export const createSkill = createHandler(Skill, 'Skill');
export const updateSkill = updateHandler(Skill, 'Skill');
export const deleteSkill = deleteHandler(Skill, 'Skill');

// Experience
export const getExperience = async (req, res, next) => {
  try {
    const experiences = await Experience.find().sort({ order: 1, createdAt: -1 });
    res.status(200).json({ success: true, count: experiences.length, data: experiences });
  } catch (error) {
    next(error);
  }
};
export const createExperience = createHandler(Experience, 'Experience');
export const updateExperience = updateHandler(Experience, 'Experience');
export const deleteExperience = deleteHandler(Experience, 'Experience');

// Projects
export const getProjects = async (req, res, next) => {
  try {
    const projects = await Project.find().sort({ order: 1, createdAt: -1 });
    const formatted = projects.map((project) =>
      withOptimizedImage(project, 'image', { width: 960, height: 600, crop: 'fill' })
    );
    res.status(200).json({ success: true, count: formatted.length, data: formatted });
  } catch (error) {
    next(error);
  }
};
export const createProject = createHandler(Project, 'Project');
export const updateProject = updateHandler(Project, 'Project');
export const deleteProject = deleteHandler(Project, 'Project');

// Certificates
export const getCertificates = async (req, res, next) => {
  try {
    const certificates = await Certificate.find().sort({ order: 1, createdAt: -1 });
    const formatted = certificates.map((cert) =>
      withOptimizedImage(cert, 'image', { width: 1000, crop: 'limit' })
    );
    res.status(200).json({ success: true, count: formatted.length, data: formatted });
  } catch (error) {
    next(error);
  }
};
export const createCertificate = createHandler(Certificate, 'Certificate');
export const updateCertificate = updateHandler(Certificate, 'Certificate');
export const deleteCertificate = deleteHandler(Certificate, 'Certificate');

// Achievements
export const getAchievements = async (req, res, next) => {
  try {
    const achievements = await Achievement.find().sort({ order: 1, createdAt: -1 });
    res.status(200).json({ success: true, count: achievements.length, data: achievements });
  } catch (error) {
    next(error);
  }
};
export const createAchievement = createHandler(Achievement, 'Achievement');
export const updateAchievement = updateHandler(Achievement, 'Achievement');
export const deleteAchievement = deleteHandler(Achievement, 'Achievement');

// Testimonials
export const getTestimonials = async (req, res, next) => {
  try {
    const testimonials = await Testimonial.find().sort({ order: 1, createdAt: -1 });
    const formatted = testimonials.map((item) =>
      withOptimizedImage(item, 'avatar', { width: 200, height: 200, crop: 'fill', gravity: 'face' })
    );
    res.status(200).json({ success: true, count: formatted.length, data: formatted });
  } catch (error) {
    next(error);
  }
};
export const createTestimonial = createHandler(Testimonial, 'Testimonial');
export const updateTestimonial = updateHandler(Testimonial, 'Testimonial');
export const deleteTestimonial = deleteHandler(Testimonial, 'Testimonial');
