"use client";

import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Job } from "@/types";
import { formatCurrency, formatDate } from "@/lib/utils";
import { MapPin, Briefcase, DollarSign, Calendar, Edit, Trash2 } from "lucide-react";

interface JobCardProps {
  job: Job;
  onDelete?: (id: string) => void;
  showActions?: boolean;
}

export default function JobCard({ job, onDelete, showActions = true }: JobCardProps) {
  const handleDelete = () => {
    if (onDelete && confirm("Are you sure you want to delete this job?")) {
      onDelete(job.id);
    }
  };

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <CardTitle className="text-xl mb-2">{job.title}</CardTitle>
            <div className="flex flex-wrap gap-2 mb-3">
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

          {showActions && (
            <div className="flex gap-2 pt-4 border-t">
              <Link href={`/recruiter/jobs/${job.id}`} className="flex-1">
                <Button variant="outline" className="w-full" size="sm">
                  View Details
                </Button>
              </Link>
              <Link href={`/recruiter/jobs/${job.id}/edit`}>
                <Button variant="outline" size="sm">
                  <Edit className="h-4 w-4" />
                </Button>
              </Link>
              {onDelete && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleDelete}
                  className="text-error hover:text-error"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              )}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

