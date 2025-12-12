"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface JobApplicationFormProps {
  jobId: string;
  onSubmit: (coverLetter: string) => void;
  isLoading?: boolean;
  hasApplied?: boolean;
}

export default function JobApplicationForm({
  jobId,
  onSubmit,
  isLoading = false,
  hasApplied = false,
}: JobApplicationFormProps) {
  const [coverLetter, setCoverLetter] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(coverLetter);
  };

  if (hasApplied) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Application Submitted</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            You have already applied for this position. Check your applications
            page to view the status.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Apply for this Position</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="coverLetter">Cover Letter *</Label>
            <Textarea
              id="coverLetter"
              value={coverLetter}
              onChange={(e) => setCoverLetter(e.target.value)}
              placeholder="Tell us why you're interested in this position and what makes you a great fit..."
              rows={6}
              required
            />
            <p className="text-xs text-muted-foreground">
              Write a compelling cover letter that highlights your relevant
              experience and skills.
            </p>
          </div>

          <div className="space-y-2">
            <Label>Resume</Label>
            <div className="border-2 border-dashed rounded-md p-4 text-center">
              <p className="text-sm text-muted-foreground">
                Resume upload feature coming soon
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                For now, your profile information will be used
              </p>
            </div>
          </div>

          <Button type="submit" disabled={isLoading} className="w-full">
            {isLoading ? "Submitting..." : "Submit Application"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}

