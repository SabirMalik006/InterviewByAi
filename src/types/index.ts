/**
 * Type definitions for SmartHire platform
 * Centralized type definitions for better type safety and maintainability
 */

export type UserRole = "recruiter" | "candidate";

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  createdAt: Date;
}

export interface Recruiter extends User {
  role: "recruiter";
  companyName: string;
  companySize?: string;
  industry?: string;
}

export interface Candidate extends User {
  role: "candidate";
  skills: string[];
  experience: string;
  resumeUrl?: string;
  education: string[];
}

export interface Job {
  id: string;
  title: string;
  description: string;
  requirements: string[];
  salaryRange: {
    min: number;
    max: number;
  };
  location: "remote" | "onsite" | "hybrid";
  jobType: "full-time" | "part-time" | "internship";
  status: "active" | "closed";
  createdBy: string;
  createdAt: Date;
}

export interface Application {
  id: string;
  jobId: string;
  candidateId: string;
  status: "pending" | "reviewed" | "interview-scheduled" | "accepted" | "rejected";
  appliedAt: Date;
  coverLetter?: string;
}

export interface Interview {
  id: string;
  jobId: string;
  candidateId: string;
  applicationId?: string;
  type: "ai" | "human";
  status: "scheduled" | "in-progress" | "completed";
  scheduledAt?: Date;
  questions: {
    question: string;
    idealAnswer: string;
  }[];
  responses: {
    question: string;
    answer: string;
    videoUrl?: string;
  }[];
  scores: {
    technical: number;
    communication: number;
    confidence: number;
  };
  feedback: string;
  completedAt?: Date;
}

