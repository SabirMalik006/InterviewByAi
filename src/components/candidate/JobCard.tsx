"use client";

import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Job } from "@/types";
import { formatCurrency, formatDate } from "@/lib/utils";
import { MapPin, Briefcase, DollarSign, Calendar, ArrowRight } from "lucide-react";

interface JobCardProps {
  job: Job;
  hasApplied?: boolean;
}

export default function CandidateJobCard({ job, hasApplied = false }: JobCardProps) {
  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <CardTitle className="text-xl mb-2">{job.title}</CardTitle>
            <div className="flex flex-wrap gap-2 mb-3">
              <Badge variant="outline" className="capitalize">
                {job.jobType}
              </Badge>
              <Badge variant="outline" className="capitalize">
                {job.location}
              </Badge>
              {hasApplied && (
                <Badge variant="success">Applied</Badge>
              )}
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          <p className="text-sm text-muted-foreground line-clamp-2">
            {job.description}
          </p>

          <div className="grid grid-cols-2 gap-3 text-sm">
            <div className="flex items-center gap-2 text-muted-foreground">
              <DollarSign className="h-4 w-4" />
              <span>
                {formatCurrency(job.salaryRange.min)} -{" "}
                {formatCurrency(job.salaryRange.max)}
              </span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <MapPin className="h-4 w-4" />
              <span className="capitalize">{job.location}</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <Briefcase className="h-4 w-4" />
              <span className="capitalize">{job.jobType}</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <Calendar className="h-4 w-4" />
              <span>{formatDate(job.createdAt)}</span>
            </div>
          </div>

          <div className="pt-4 border-t">
            <Link href={`/candidate/jobs/${job.id}`}>
              <Button className="w-full" size="sm">
                {hasApplied ? "View Application" : "View Details"}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

