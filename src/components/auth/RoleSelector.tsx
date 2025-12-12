"use client";

import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { Briefcase, User } from "lucide-react";

interface RoleSelectorProps {
  role: "recruiter" | "candidate";
  onRoleChange: (role: "recruiter" | "candidate") => void;
}

export default function RoleSelector({ role, onRoleChange }: RoleSelectorProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
      <button
        type="button"
        onClick={() => onRoleChange("recruiter")}
        className="text-left focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 rounded-lg transition-all duration-200"
      >
        <Card
          className={cn(
            "transition-all duration-200 ease-in-out cursor-pointer border-2 transform hover:scale-[1.02] hover:shadow-lg",
            role === "recruiter"
              ? "border-primary bg-primary/10 shadow-md"
              : "border-border bg-surface hover:border-primary/50 hover:bg-surface-elevated"
          )}
        >
          <CardContent className="p-4 sm:p-6">
            <div className="flex items-center gap-3 sm:gap-4">
              <div
                className={cn(
                  "p-2 sm:p-3 rounded-lg transition-all duration-200 flex-shrink-0",
                  role === "recruiter"
                    ? "bg-primary text-primary-foreground shadow-md"
                    : "bg-muted text-muted-foreground"
                )}
              >
                <Briefcase className="h-5 w-5 sm:h-6 sm:w-6" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-base sm:text-lg transition-colors">
                  Recruiter
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground">
                  Post jobs and find talent
                </p>
              </div>
              {role === "recruiter" && (
                <div className="h-4 w-4 sm:h-5 sm:w-5 rounded-full bg-primary flex items-center justify-center shadow-sm animate-in fade-in zoom-in duration-200 flex-shrink-0">
                  <div className="h-1.5 w-1.5 sm:h-2 sm:w-2 rounded-full bg-primary-foreground" />
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </button>

      <button
        type="button"
        onClick={() => onRoleChange("candidate")}
        className="text-left focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 rounded-lg transition-all duration-200"
      >
        <Card
          className={cn(
            "transition-all duration-200 ease-in-out cursor-pointer border-2 transform hover:scale-[1.02] hover:shadow-lg",
            role === "candidate"
              ? "border-primary bg-primary/10 shadow-md"
              : "border-border bg-surface hover:border-primary/50 hover:bg-surface-elevated"
          )}
        >
          <CardContent className="p-4 sm:p-6">
            <div className="flex items-center gap-3 sm:gap-4">
              <div
                className={cn(
                  "p-2 sm:p-3 rounded-lg transition-all duration-200 flex-shrink-0",
                  role === "candidate"
                    ? "bg-primary text-primary-foreground shadow-md"
                    : "bg-muted text-muted-foreground"
                )}
              >
                <User className="h-5 w-5 sm:h-6 sm:w-6" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-base sm:text-lg transition-colors">
                  Candidate
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground">
                  Find jobs and apply
                </p>
              </div>
              {role === "candidate" && (
                <div className="h-4 w-4 sm:h-5 sm:w-5 rounded-full bg-primary flex items-center justify-center shadow-sm animate-in fade-in zoom-in duration-200 flex-shrink-0">
                  <div className="h-1.5 w-1.5 sm:h-2 sm:w-2 rounded-full bg-primary-foreground" />
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </button>
    </div>
  );
}

