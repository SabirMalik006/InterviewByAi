"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Briefcase, Users, Video, TrendingUp } from "lucide-react";
import {
  getJobsByRecruiterId,
  getApplicationsByJobId,
  mockApplications,
} from "@/lib/mock-data";
import { formatCurrency } from "@/lib/utils";
import Link from "next/link";

export default function RecruiterDashboard() {
  const [user, setUser] = useState<any>(null);
  const [stats, setStats] = useState({
    activeJobs: 0,
    totalApplications: 0,
    interviewsToday: 0,
    recentActivity: 0,
  });

  useEffect(() => {
    const userData = localStorage.getItem("user");
    if (userData) {
      const parsedUser = JSON.parse(userData);
      setUser(parsedUser);

      const recruiterJobs = getJobsByRecruiterId(parsedUser.id);
      const activeJobs = recruiterJobs.filter((j) => j.status === "active");
      const applications = mockApplications.filter((app) =>
        recruiterJobs.some((job) => job.id === app.jobId)
      );
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      setStats({
        activeJobs: activeJobs.length,
        totalApplications: applications.length,
        interviewsToday: 0, // Will be implemented in Phase 4
        recentActivity: applications.filter(
          (app) => new Date(app.appliedAt) >= new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
        ).length,
      });
    }
  }, []);

  const statCards = [
    {
      title: "Active Jobs",
      value: stats.activeJobs,
      icon: Briefcase,
      description: "Currently posted",
    },
    {
      title: "Total Applications",
      value: stats.totalApplications,
      icon: Users,
      description: "All time",
    },
    {
      title: "Interviews Today",
      value: stats.interviewsToday,
      icon: Video,
      description: "Scheduled",
    },
    {
      title: "Recent Activity",
      value: stats.recentActivity,
      icon: TrendingUp,
      description: "Last 7 days",
    },
  ];

  const recentJobs = user ? getJobsByRecruiterId(user.id).slice(0, 3) : [];

  return (
    <div className="space-y-6 sm:space-y-8 w-full">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-foreground">Dashboard</h1>
        <p className="text-sm sm:text-base text-muted-foreground mt-1">
          Welcome back, {user?.name || "Recruiter"}!
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((stat) => {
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

      <div>
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 sm:gap-0 mb-4">
          <h2 className="text-xl sm:text-2xl font-bold text-foreground">Recent Jobs</h2>
          <Link href="/recruiter/jobs">
            <span className="text-sm text-primary hover:underline">
              View all
            </span>
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {recentJobs.map((job) => (
            <Card key={job.id}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <CardTitle className="text-lg">{job.title}</CardTitle>
                  <Badge
                    variant={job.status === "active" ? "success" : "secondary"}
                  >
                    {job.status}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Salary</span>
                    <span className="font-medium">
                      {formatCurrency(job.salaryRange.min)} -{" "}
                      {formatCurrency(job.salaryRange.max)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Location</span>
                    <span className="font-medium capitalize">{job.location}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}

