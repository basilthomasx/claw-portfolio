import { asyncHandler } from '../../utils/asyncHandler.js';
import {
  getPortfolioOverview,
  addProject,
  updateProject,
  deleteProject,
  updateProfile,
} from './admin.service.js';

export const getPortfolio = asyncHandler(async (_req, res) => {
  const data = await getPortfolioOverview();
  res.status(200).json({ success: true, data });
});

export const createProject = asyncHandler(async (req, res) => {
  const projects = await addProject(req.body);
  res.status(201).json({ success: true, data: { projects } });
});

export const editProject = asyncHandler(async (req, res) => {
  const index = Number.parseInt(req.params.index, 10);
  const projects = await updateProject(index, req.body);
  res.status(200).json({ success: true, data: { projects } });
});

export const removeProject = asyncHandler(async (req, res) => {
  const index = Number.parseInt(req.params.index, 10);
  const projects = await deleteProject(index);
  res.status(200).json({ success: true, data: { projects } });
});

export const editProfile = asyncHandler(async (req, res) => {
  const profile = await updateProfile(req.body);
  res.status(200).json({ success: true, data: { profile } });
});
