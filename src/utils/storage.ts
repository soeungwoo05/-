import { INITIAL_PORTFOLIO_PROJECTS } from '../data/studioData';
import { DesignInquiry, PortfolioProject } from '../types';

const PROJECTS_STORAGE_KEY = 'luno_design_portfolio_projects_v3';
const INQUIRIES_STORAGE_KEY = 'luno_design_inquiries_v1';

export function loadProjects(): PortfolioProject[] {
  try {
    const raw = localStorage.getItem(PROJECTS_STORAGE_KEY);
    if (!raw) {
      return INITIAL_PORTFOLIO_PROJECTS;
    }
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }
    return INITIAL_PORTFOLIO_PROJECTS;
  } catch {
    return INITIAL_PORTFOLIO_PROJECTS;
  }
}

export function saveProjects(projects: PortfolioProject[]): void {
  try {
    localStorage.setItem(PROJECTS_STORAGE_KEY, JSON.stringify(projects));
  } catch (err) {
    console.error('Failed to save portfolio projects:', err);
  }
}

export function resetProjects(): PortfolioProject[] {
  try {
    localStorage.removeItem(PROJECTS_STORAGE_KEY);
  } catch {
    // ignore storage errors
  }
  return INITIAL_PORTFOLIO_PROJECTS;
}

export function loadInquiries(): DesignInquiry[] {
  try {
    const raw = localStorage.getItem(INQUIRIES_STORAGE_KEY);
    if (!raw) {
      return [];
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveInquiries(inquiries: DesignInquiry[]): void {
  try {
    localStorage.setItem(INQUIRIES_STORAGE_KEY, JSON.stringify(inquiries));
  } catch (err) {
    console.error('Failed to save inquiries:', err);
  }
}
