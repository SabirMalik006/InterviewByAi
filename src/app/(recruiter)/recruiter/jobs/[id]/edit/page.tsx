"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import JobForm from "@/components/recruiter/JobForm";
import { Job } from "@/types";
import { getJobById, updateJob } from "@/lib/mock-data";

export default function EditJobPage() {
  const params = useParams();
  const router = useRouter();
  const [job, setJob] = useState<Job | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const jobId = params.id as string;
    const foundJob = getJobById(jobId);
    setJob(foundJob || null);
  }, [params.id]);

  const handleSubmit = async (jobData: Omit<Job, "id" | "createdAt">) => {
    if (!job) return;

    setIsLoading(true);
    try {
      const updatedJob = updateJob(job.id, jobData);

      if (updatedJob) {
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 500));
        router.push("/recruiter/jobs");
      } else {
        alert("Failed to update job. Please try again.");
      }
    } catch (error) {
      console.error("Error updating job:", error);
      alert("Failed to update job. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  if (!job) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">Job not found</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <JobForm job={job} onSubmit={handleSubmit} isLoading={isLoading} />
    </div>
  );
}

