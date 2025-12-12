"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import RoleSelector from "@/components/auth/RoleSelector";
import SignupForm from "@/components/auth/SignupForm";

export default function RegisterPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [role, setRole] = useState<"recruiter" | "candidate">("recruiter");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const roleParam = searchParams.get("role");
    if (roleParam === "candidate" || roleParam === "recruiter") {
      setRole(roleParam);
    }
  }, [searchParams]);

  const handleSubmit = async (formData: any) => {
    setError("");

    // Validation
    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    if (role === "recruiter") {
      if (!formData.companyName) {
        setError("Company name is required");
        return;
      }
    } else {
      if (!formData.skills || formData.skills.length === 0) {
        setError("Please add at least one skill");
        return;
      }
      if (!formData.experience) {
        setError("Experience level is required");
        return;
      }
    }

    setIsLoading(true);

    try {
      // Create user object
      const userData: any = {
        id: `${role}${Date.now()}`,
        email: formData.email,
        name: formData.name,
        role,
        createdAt: new Date().toISOString(),
      };

      if (role === "recruiter") {
        userData.companyName = formData.companyName;
        userData.companySize = formData.companySize || "";
        userData.industry = formData.industry || "";
      } else {
        userData.skills = formData.skills;
        userData.experience = formData.experience;
        userData.education = formData.education || [];
      }

      // Store user in localStorage
      localStorage.setItem("user", JSON.stringify(userData));

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // Redirect to appropriate dashboard
      if (role === "recruiter") {
        router.push("/recruiter/dashboard");
      } else {
        router.push("/candidate/dashboard");
      }
    } catch (err) {
      setError("An error occurred. Please try again.");
      console.error("Registration error:", err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto page-transition px-4 sm:px-6 lg:px-0">
      <Card className="shadow-lg">
        <CardHeader className="space-y-1 text-center px-4 sm:px-6 pt-6 sm:pt-6">
          <CardTitle className="text-2xl sm:text-3xl font-bold text-foreground">Create Your Account</CardTitle>
          <CardDescription className="text-sm sm:text-base text-muted-foreground">
            Join SmartHire and start your journey
          </CardDescription>
        </CardHeader>
        <CardContent className="px-4 sm:px-6 pb-6">
          <RoleSelector role={role} onRoleChange={setRole} />

          <SignupForm
            role={role}
            onSubmit={handleSubmit}
            isLoading={isLoading}
            error={error}
          />

          <div className="mt-6 text-center text-sm">
            <span className="text-muted-foreground">Already have an account? </span>
            <Link
              href={`/auth/login?role=${role}`}
              className="text-primary hover:underline font-semibold transition-colors hover:text-primary/80"
            >
              Sign in
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

