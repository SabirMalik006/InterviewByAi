/**
 * Application constants
 * Centralized constants for better maintainability
 */

export const ROUTES = {
  HOME: "/",
  LOGIN: "/auth/login",
  REGISTER: "/auth/register",
  RECRUITER: {
    DASHBOARD: "/recruiter/dashboard",
    JOBS: "/recruiter/jobs",
    CANDIDATES: "/recruiter/candidates",
    INTERVIEWS: "/recruiter/interviews",
  },
  CANDIDATE: {
    DASHBOARD: "/candidate/dashboard",
    JOBS: "/candidate/jobs",
    APPLICATIONS: "/candidate/applications",
    PRACTICE: "/candidate/practice",
  },
} as const;

export const JOB_LOCATIONS = ["remote", "onsite", "hybrid"] as const;
export const JOB_TYPES = ["full-time", "part-time", "internship"] as const;
export const APPLICATION_STATUSES = [
  "pending",
  "reviewed",
  "interview-scheduled",
  "accepted",
  "rejected",
] as const;
export const INTERVIEW_STATUSES = ["scheduled", "in-progress", "completed"] as const;
export const INTERVIEW_TYPES = ["ai", "human"] as const;

export const APP_CONFIG = {
  name: "SmartHire",
  description: "AI-powered interview platform for smart hiring",
  version: "1.0.0",
} as const;

