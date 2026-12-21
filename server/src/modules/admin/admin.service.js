import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ApiError } from '../../utils/ApiError.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Points to client/src/data/portfolio.json relative to server/src/modules/admin/
const PORTFOLIO_JSON_PATH = path.resolve(
  __dirname,
  '../../../../client/src/data/portfolio.json'
);

async function readPortfolioFile() {
  try {
    const raw = await fs.readFile(PORTFOLIO_JSON_PATH, 'utf-8');
    return JSON.parse(raw);
  } catch {
    throw new ApiError(500, 'Could not read client/src/data/portfolio.json');
  }
}

async function writePortfolioFile(sections) {
  try {
    await fs.writeFile(
      PORTFOLIO_JSON_PATH,
      `${JSON.stringify(sections, null, 2)}\n`,
      'utf-8'
    );
  } catch {
    throw new ApiError(500, 'Could not write client/src/data/portfolio.json');
  }
}

export async function getPortfolioOverview() {
  const sections = await readPortfolioFile();
  const home = sections.find((s) => s.id === 'home');
  const about = sections.find((s) => s.id === 'about');
  const projects = sections.find((s) => s.id === 'projects');

  return {
    profile: {
      headline: home?.details?.headline || 'Basil Thomas',
      role: home?.details?.role || '',
      homeSummary: home?.summary || '',
      bio: about?.details?.bio || '',
      interests: home?.details?.interests || [],
    },
    projects: projects?.details?.projectsList || [],
  };
}

export async function addProject(projectInput) {
  const sections = await readPortfolioFile();
  const projectsSec = sections.find((s) => s.id === 'projects');
  if (!projectsSec?.details?.projectsList) {
    throw new ApiError(500, 'Projects section not found in portfolio.json');
  }

  projectsSec.details.projectsList.unshift(projectInput);
  await writePortfolioFile(sections);
  return projectsSec.details.projectsList;
}

export async function updateProject(index, projectInput) {
  const sections = await readPortfolioFile();
  const projectsSec = sections.find((s) => s.id === 'projects');
  const list = projectsSec?.details?.projectsList;

  if (!list || index < 0 || index >= list.length) {
    throw new ApiError(404, 'Project index not found');
  }

  list[index] = projectInput;
  await writePortfolioFile(sections);
  return list;
}

export async function deleteProject(index) {
  const sections = await readPortfolioFile();
  const projectsSec = sections.find((s) => s.id === 'projects');
  const list = projectsSec?.details?.projectsList;

  if (!list || index < 0 || index >= list.length) {
    throw new ApiError(404, 'Project index not found');
  }

  list.splice(index, 1);
  await writePortfolioFile(sections);
  return list;
}

export async function updateProfile({ role, homeSummary, bio, interests }) {
  const sections = await readPortfolioFile();
  const home = sections.find((s) => s.id === 'home');
  const about = sections.find((s) => s.id === 'about');
  const contact = sections.find((s) => s.id === 'contact');

  if (home) {
    home.subtitle = role;
    home.summary = homeSummary;
    home.details.role = role;
    home.details.interests = interests;
  }
  if (about) {
    about.subtitle = role;
    about.details.bio = bio;
    about.details.interests = interests;
  }
  if (contact) {
    contact.details.title = role;
  }

  await writePortfolioFile(sections);
  return { role, homeSummary, bio, interests };
}
