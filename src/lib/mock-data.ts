/**
 * Mock data utilities for SmartHire platform
 * Provides sample data and helper functions for development
 */

import { Job, Application, Candidate, Recruiter } from "@/types";

// Mock Recruiters
export const mockRecruiters: Recruiter[] = [
  {
    id: "rec1",
    email: "john@techcorp.com",
    name: "John Smith",
    role: "recruiter",
    companyName: "TechCorp Inc.",
    companySize: "50-200",
    industry: "Technology",
    createdAt: new Date("2024-01-15"),
  },
  {
    id: "rec2",
    email: "sarah@startup.io",
    name: "Sarah Johnson",
    role: "recruiter",
    companyName: "StartupIO",
    companySize: "10-50",
    industry: "SaaS",
    createdAt: new Date("2024-02-01"),
  },
];

// Mock Candidates
export const mockCandidates: Candidate[] = [
  {
    id: "cand1",
    email: "alice@email.com",
    name: "Alice Williams",
    role: "candidate",
    skills: ["React", "TypeScript", "Node.js", "MongoDB"],
    experience: "2-5 years",
    education: ["BS Computer Science - MIT"],
    createdAt: new Date("2024-01-20"),
  },
  {
    id: "cand2",
    email: "bob@email.com",
    name: "Bob Martinez",
    role: "candidate",
    skills: ["Python", "Django", "PostgreSQL", "AWS"],
    experience: "1-3 years",
    education: ["BS Software Engineering - Stanford"],
    createdAt: new Date("2024-02-10"),
  },
  {
    id: "cand3",
    email: "charlie@email.com",
    name: "Charlie Brown",
    role: "candidate",
    skills: ["JavaScript", "Vue.js", "Express", "MySQL"],
    experience: "0-1 years",
    education: ["BS Web Development - UC Berkeley"],
    createdAt: new Date("2024-02-15"),
  },
];

// Mock Jobs
export const mockJobs: Job[] = [
  {
    id: "job1",
    title: "Senior Full-Stack Developer",
    description:
      "We are looking for an experienced full-stack developer to join our growing team. You will work on building scalable web applications using modern technologies.",
    requirements: [
      "5+ years of experience in full-stack development",
      "Proficiency in React and Node.js",
      "Experience with cloud platforms (AWS, Azure)",
      "Strong problem-solving skills",
      "Excellent communication skills",
    ],
    salaryRange: { min: 120000, max: 180000 },
    location: "hybrid",
    jobType: "full-time",
    status: "active",
    createdBy: "rec1",
    createdAt: new Date("2024-03-01"),
  },
  {
    id: "job2",
    title: "Frontend Developer",
    description:
      "Join our frontend team to build beautiful and intuitive user interfaces. Work with cutting-edge technologies and collaborate with designers.",
    requirements: [
      "3+ years of frontend development experience",
      "Expertise in React, TypeScript, and Tailwind CSS",
      "Experience with state management (Redux, Zustand)",
      "Portfolio demonstrating UI/UX skills",
    ],
    salaryRange: { min: 90000, max: 130000 },
    location: "remote",
    jobType: "full-time",
    status: "active",
    createdBy: "rec1",
    createdAt: new Date("2024-03-05"),
  },
  {
    id: "job3",
    title: "Backend Engineer",
    description:
      "Design and implement robust backend systems. Work on APIs, databases, and microservices architecture.",
    requirements: [
      "4+ years of backend development",
      "Proficiency in Python or Node.js",
      "Experience with databases (PostgreSQL, MongoDB)",
      "Knowledge of REST and GraphQL APIs",
    ],
    salaryRange: { min: 110000, max: 160000 },
    location: "onsite",
    jobType: "full-time",
    status: "active",
    createdBy: "rec2",
    createdAt: new Date("2024-03-10"),
  },
  {
    id: "job4",
    title: "Software Engineering Intern",
    description:
      "Great opportunity for students to gain real-world experience. Work on real projects with mentorship from senior engineers.",
    requirements: [
      "Currently pursuing CS degree",
      "Basic knowledge of programming",
      "Eagerness to learn",
      "Available for 3-6 months",
    ],
    salaryRange: { min: 30000, max: 50000 },
    location: "hybrid",
    jobType: "internship",
    status: "active",
    createdBy: "rec2",
    createdAt: new Date("2024-03-12"),
  },
];

// Mock Applications
export const mockApplications: Application[] = [
  {
    id: "app1",
    jobId: "job1",
    candidateId: "cand1",
    status: "interview-scheduled",
    appliedAt: new Date("2024-03-02"),
    coverLetter: "I am excited to apply for this position...",
  },
  {
    id: "app2",
    jobId: "job2",
    candidateId: "cand1",
    status: "reviewed",
    appliedAt: new Date("2024-03-06"),
  },
  {
    id: "app3",
    jobId: "job2",
    candidateId: "cand2",
    status: "pending",
    appliedAt: new Date("2024-03-07"),
  },
  {
    id: "app4",
    jobId: "job3",
    candidateId: "cand2",
    status: "interview-scheduled",
    appliedAt: new Date("2024-03-11"),
  },
];

/**
 * Get job by ID
 */
export function getJobById(id: string): Job | undefined {
  return mockJobs.find((job) => job.id === id);
}

/**
 * Get candidate by ID
 */
export function getCandidateById(id: string): Candidate | undefined {
  return mockCandidates.find((candidate) => candidate.id === id);
}

/**
 * Get recruiter by ID
 */
export function getRecruiterById(id: string): Recruiter | undefined {
  return mockRecruiters.find((recruiter) => recruiter.id === id);
}

/**
 * Get applications by job ID
 */
export function getApplicationsByJobId(jobId: string): Application[] {
  return mockApplications.filter((app) => app.jobId === jobId);
}

/**
 * Get applications by candidate ID
 */
export function getApplicationsByCandidateId(candidateId: string): Application[] {
  return mockApplications.filter((app) => app.candidateId === candidateId);
}

/**
 * Get jobs by recruiter ID
 */
export function getJobsByRecruiterId(recruiterId: string): Job[] {
  return mockJobs.filter((job) => job.createdBy === recruiterId);
}

/**
 * Get active jobs (for candidates to browse)
 */
export function getActiveJobs(): Job[] {
  return mockJobs.filter((job) => job.status === "active");
}

/**
 * Check if candidate has applied to job
 */
export function hasCandidateApplied(
  jobId: string,
  candidateId: string
): boolean {
  return mockApplications.some(
    (app) => app.jobId === jobId && app.candidateId === candidateId
  );
}

/**
 * Create a new job (simulated)
 */
export function createJob(job: Omit<Job, "id" | "createdAt">): Job {
  const newJob: Job = {
    ...job,
    id: `job${Date.now()}`,
    createdAt: new Date(),
  };
  mockJobs.push(newJob);
  return newJob;
}

/**
 * Update a job (simulated)
 */
export function updateJob(id: string, updates: Partial<Job>): Job | null {
  const index = mockJobs.findIndex((job) => job.id === id);
  if (index === -1) return null;

  mockJobs[index] = { ...mockJobs[index], ...updates };
  return mockJobs[index];
}

/**
 * Delete a job (simulated)
 */
export function deleteJob(id: string): boolean {
  const index = mockJobs.findIndex((job) => job.id === id);
  if (index === -1) return false;

  mockJobs.splice(index, 1);
  return true;
}

/**
 * Submit a job application (simulated)
 */
export function submitApplication(
  application: Omit<Application, "id" | "appliedAt">
): Application {
  const newApplication: Application = {
    ...application,
    id: `app${Date.now()}`,
    appliedAt: new Date(),
  };
  mockApplications.push(newApplication);
  return newApplication;
}

