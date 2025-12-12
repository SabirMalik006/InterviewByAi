"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FileText, Video, Briefcase, TrendingUp } from "lucide-react";
import Link from "next/link";
import {
  getApplicationsByCandidateId,
  getActiveJobs,
  hasCandidateApplied,
} from "@/lib/mock-data";
import { formatCurrency, formatDate } from "@/lib/utils";

export default function CandidateDashboard() {
  const [user, setUser] = useState<any>(null);
  const [applications, setApplications] = useState<any[]>([]);
  const [recommendedJobs, setRecommendedJobs] = useState<any[]>([]);

  useEffect(() => {
    const userData = localStorage.getItem("user");
    if (userData) {
      const parsedUser = JSON.parse(userData);
      setUser(parsedUser);

      const userApplications = getApplicationsByCandidateId(parsedUser.id);
      setApplications(userApplications);

      const allJobs = getActiveJobs();
      const appliedJobIds = userApplications.map((app) => app.jobId);
      const recommended = allJobs
        .filter((job) => !appliedJobIds.includes(job.id))
        .slice(0, 3);
      setRecommendedJobs(recommended);
    }
  }, []);

  const stats = [
    {
      title: "Applications",
      value: applications.length,
      icon: FileText,
      description: "Total submitted",
    },
    {
      title: "Upcoming Interviews",
      value: 0,
      icon: Video,
      description: "Scheduled",
    },
    {
      title: "Active Jobs",
      value: getActiveJobs().length,
      icon: Briefcase,
      description: "Available",
    },
    {
      title: "Mock Interviews",
      value: 0,
      icon: TrendingUp,
      description: "Completed",
    },
  ];

  return (
    <div className="space-y-6 sm:space-y-8 w-full">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-foreground">Dashboard</h1>
        <p className="text-sm sm:text-base text-muted-foreground mt-1">
          Welcome back, {user?.name || "Candidate"}!
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.title}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  {stat.title}
                </CardTitle>
                <Icon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className="text-xs text-muted-foreground">
                  {stat.description}
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {recommendedJobs.length > 0 && (
        <div>
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 sm:gap-0 mb-4">
            <h2 className="text-xl sm:text-2xl font-bold text-foreground">Recommended Jobs</h2>
            <Link href="/candidate/jobs">
              <span className="text-sm text-primary hover:underline">
                Browse all
              </span>
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {recommendedJobs.map((job) => (
              <Card key={job.id}>
                <CardHeader>
                  <CardTitle className="text-lg">{job.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 text-sm mb-4">
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Salary</span>
                      <span className="font-medium">
                        {formatCurrency(job.salaryRange.min)} -{" "}
                        {formatCurrency(job.salaryRange.max)}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Location</span>
                      <span className="font-medium capitalize">
                        {job.location}
                      </span>
                    </div>
                  </div>
                  <Link href={`/candidate/jobs/${job.id}`}>
                    <Button className="w-full">View Details</Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

