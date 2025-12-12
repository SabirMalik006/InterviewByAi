"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import JobForm from "@/components/recruiter/JobForm";
import { Job } from "@/types";
import { createJob } from "@/lib/mock-data";

export default function CreateJobPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (jobData: Omit<Job, "id" | "createdAt">) => {
    setIsLoading(true);
    try {
      const userData = localStorage.getItem("user");
      const user = userData ? JSON.parse(userData) : null;

      const newJob = createJob({
        ...jobData,
        createdBy: user?.id || "rec1",
      });

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 500));

      router.push("/recruiter/jobs");
    } catch (error) {
      console.error("Error creating job:", error);
      alert("Failed to create job. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <JobForm onSubmit={handleSubmit} isLoading={isLoading} />
    </div>
  );
}

