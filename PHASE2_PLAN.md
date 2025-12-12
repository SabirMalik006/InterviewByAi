# Phase 2: Job Management System - Implementation Plan

## 📋 Overview

Phase 2 focuses on building a complete job management system with:
- Job posting management for recruiters (CRUD operations)
- Job browsing and application system for candidates
- Application tracking and management

## 🎯 Features

### For Recruiters
1. **Job Posting Management**
   - Create new job postings
   - Edit existing jobs
   - Delete jobs
   - View all posted jobs
   - Filter and search jobs

### For Candidates
1. **Job Browsing**
   - Browse all active jobs
   - Search and filter jobs
   - View job details
   - Apply for jobs

2. **Application Management**
   - Submit job applications
   - View application status
   - Track applied jobs

## 📁 Components to Create

### UI Components
1. **JobCard.tsx** - Display individual job card
   - Job title, company, location, salary
   - Job type and status badge
   - Action buttons (View, Edit, Delete for recruiters; Apply for candidates)

2. **JobForm.tsx** - Create/Edit job form
   - Title, description, requirements
   - Salary range, location, job type
   - Status toggle
   - Form validation

3. **JobList.tsx** - Jobs listing component
   - Grid/List view toggle
   - Search and filter functionality
   - Pagination (optional)

4. **JobApplicationForm.tsx** - Application submission form
   - Cover letter textarea
   - Resume upload (placeholder)
   - Submit button

### Page Components
1. **Recruiter Jobs Pages**
   - `/recruiter/jobs` - Job listing page
   - `/recruiter/jobs/create` - Create job page
   - `/recruiter/jobs/[id]/edit` - Edit job page

2. **Candidate Jobs Pages**
   - `/candidate/jobs` - Browse jobs page
   - `/candidate/jobs/[id]` - Job detail page with apply form

## 🗂️ File Structure

```
src/
├── app/
│   ├── (recruiter)/
│   │   └── jobs/
│   │       ├── page.tsx              # Job listing
│   │       ├── create/
│   │       │   └── page.tsx          # Create job
│   │       └── [id]/
│   │           ├── page.tsx          # Job detail
│   │           └── edit/
│   │               └── page.tsx       # Edit job
│   └── (candidate)/
│       └── jobs/
│           ├── page.tsx               # Browse jobs
│           └── [id]/
│               └── page.tsx           # Job detail & apply
├── components/
│   ├── recruiter/
│   │   ├── JobCard.tsx
│   │   ├── JobForm.tsx
│   │   └── JobList.tsx
│   ├── candidate/
│   │   ├── JobCard.tsx
│   │   └── JobApplicationForm.tsx
│   └── ui/
│       ├── Badge.tsx                 # Status badges
│       └── Textarea.tsx               # If not exists
├── lib/
│   └── mock-data.ts                  # Mock data utilities
└── hooks/
    └── useJobs.ts                    # Custom hook for job operations
```

## 🔧 Implementation Steps

### Step 1: Mock Data & Utilities
- Create mock data for jobs and applications
- Create utility functions for CRUD operations
- Create custom hooks for data management

### Step 2: UI Components
- Build JobCard component (reusable for both roles)
- Build JobForm component
- Build JobList component
- Build JobApplicationForm component
- Create Badge component if needed

### Step 3: Recruiter Routes
- Create job listing page
- Create job creation page
- Create job edit page
- Implement CRUD operations

### Step 4: Candidate Routes
- Create job browsing page
- Create job detail page
- Implement application submission

### Step 5: Integration & Testing
- Connect all components
- Test all flows
- Ensure proper error handling
- Add loading states

## 🎨 Design Considerations

- Use existing design system (colors, spacing, typography)
- Responsive design (mobile-first)
- Loading states and error handling
- Form validation
- Success/error notifications
- Consistent with Phase 1 components

## 📝 Data Flow

### Recruiter Flow
1. View jobs list → Create/Edit/Delete → Update list

### Candidate Flow
1. Browse jobs → View details → Apply → Track application

## ✅ Success Criteria

- [ ] Recruiters can create, edit, and delete jobs
- [ ] Candidates can browse and search jobs
- [ ] Candidates can apply for jobs
- [ ] All forms have proper validation
- [ ] All pages are responsive
- [ ] Code follows project standards
- [ ] TypeScript types are properly used
- [ ] Components are reusable and well-documented

