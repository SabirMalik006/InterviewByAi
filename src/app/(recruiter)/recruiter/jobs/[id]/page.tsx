"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Job } from "@/types";
import { getJobById, getApplicationsByJobId } from "@/lib/mock-data";
import { formatCurrency, formatDate } from "@/lib/utils";
import { MapPin, Briefcase, DollarSign, Calendar, Edit, ArrowLeft } from "lucide-react";

export default function JobDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [job, setJob] = useState<Job | null>(null);
  const [applicationCount, setApplicationCount] = useState(0);

  useEffect(() => {
    const jobId = params.id as string;
    const foundJob = getJobById(jobId);
    if (foundJob) {
      setJob(foundJob);
      const applications = getApplicationsByJobId(jobId);
      setApplicationCount(applications.length);
    }
  }, [params.id]);

  if (!job) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">Job not found</p>
        <Link href="/recruiter/jobs">
          <Button variant="outline" className="mt-4">
            Back to Jobs
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6 w-full px-4 sm:px-0">
      <div className="flex items-center gap-4">
        <Link href="/recruiter/jobs">
          <Button variant="outline" size="sm">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back
          </Button>
        </Link>
      </div>

      <Card>
        <CardHeader className="px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-start justify-between gap-4">
            <div className="flex-1 w-full">
              <CardTitle className="text-2xl sm:text-3xl mb-4 text-foreground">{job.title}</CardTitle>
              <div className="flex flex-wrap gap-2 mb-4">
                <Badge variant={job.status === "active" ? "success" : "secondary"}>
                  {job.status}
                </Badge>
                <Badge variant="outline" className="capitalize">
                  {job.jobType}
                </Badge>
                <Badge variant="outline" className="capitalize">
                  {job.location}
                </Badge>
              </div>
            </div>
            <Link href={`/recruiter/jobs/${job.id}/edit`} className="w-full sm:w-auto">
              <Button variant="outline" className="w-full sm:w-auto">
                <Edit className="mr-2 h-4 w-4" />
                Edit
              </Button>
            </Link>
          </div>
        </CardHeader>
        <CardContent className="space-y-6 px-4 sm:px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="flex items-center gap-2">
              <DollarSign className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="text-sm text-muted-foreground">Salary</p>
                <p className="font-medium">
                  {formatCurrency(job.salaryRange.min)} -{" "}
                  {formatCurrency(job.salaryRange.max)}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="text-sm text-muted-foreground">Location</p>
                <p className="font-medium capitalize">{job.location}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Briefcase className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="text-sm text-muted-foreground">Type</p>
                <p className="font-medium capitalize">{job.jobType}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="text-sm text-muted-foreground">Posted</p>
                <p className="font-medium">{formatDate(job.createdAt)}</p>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-base sm:text-lg font-semibold mb-2 text-foreground">Description</h3>
            <p className="text-sm sm:text-base text-muted-foreground whitespace-pre-line">
              {job.description}
            </p>
          </div>

          <div>
            <h3 className="text-base sm:text-lg font-semibold mb-2 text-foreground">Requirements</h3>
            <ul className="list-disc list-inside space-y-1 text-sm sm:text-base text-muted-foreground">
              {job.requirements.map((req, index) => (
                <li key={index}>{req}</li>
              ))}
            </ul>
          </div>

          <div className="pt-4 border-t">
            <p className="text-sm text-muted-foreground">
              <span className="font-medium">{applicationCount}</span> application
              {applicationCount !== 1 ? "s" : ""} received
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

