import { Router } from 'express';
import { z } from 'zod';
import { validateRequest } from '../../middleware/validateRequest.js';
import {
  getPortfolio,
  createProject,
  editProject,
  removeProject,
  editProfile,
} from './admin.controller.js';

const router = Router();

const linkSchema = z.object({
  label: z.string().trim().min(1).max(60),
  url: z.string().trim().url('Must be a valid URL'),
});

const projectSchema = {
  body: z.object({
    name: z.string().trim().min(1, 'Project name is required').max(120),
    context: z.string().trim().min(1, 'Context is required').max(160),
    tech: z.array(z.string().trim().min(1).max(60)).min(1, 'At least one tech tag is required'),
    description: z.string().trim().min(10, 'Description must be at least 10 characters').max(1500),
    contribution: z.string().trim().min(5, 'Contribution is required').max(1000),
    links: z.array(linkSchema).default([]),
  }),
};

const indexParamSchema = {
  params: z.object({
    index: z.string().regex(/^\d+$/, 'Index must be a non-negative integer'),
  }),
};

const profileSchema = {
  body: z.object({
    role: z.string().trim().min(2).max(120),
    homeSummary: z.string().trim().min(10).max(500),
    bio: z.string().trim().min(10).max(1500),
    interests: z.array(z.string().trim().min(1).max(80)).min(1),
  }),
};

router.get('/portfolio', getPortfolio);
router.post('/projects', validateRequest(projectSchema), createProject);
router.put('/projects/:index', validateRequest({ ...indexParamSchema, ...projectSchema }), editProject);
router.delete('/projects/:index', validateRequest(indexParamSchema), removeProject);
router.put('/profile', validateRequest(profileSchema), editProfile);

export default router;
