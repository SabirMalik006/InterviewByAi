"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import PasswordStrength from "./PasswordStrength";
import { cn } from "@/lib/utils";
import { X, Upload } from "lucide-react";

interface SignupFormProps {
  role: "recruiter" | "candidate";
  onSubmit: (data: any) => void;
  isLoading?: boolean;
  error?: string;
}

export default function SignupForm({
  role,
  onSubmit,
  isLoading = false,
  error,
}: SignupFormProps) {
  // Common fields
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // Recruiter fields
  const [companyName, setCompanyName] = useState("");
  const [companySize, setCompanySize] = useState("");
  const [industry, setIndustry] = useState("");

  // Candidate fields
  const [skills, setSkills] = useState<string[]>([]);
  const [skillInput, setSkillInput] = useState("");
  const [experience, setExperience] = useState("");
  const [education, setEducation] = useState<string[]>([]);
  const [educationInput, setEducationInput] = useState("");

  const addSkill = () => {
    if (skillInput.trim() && !skills.includes(skillInput.trim())) {
      setSkills([...skills, skillInput.trim()]);
      setSkillInput("");
    }
  };

  const removeSkill = (skill: string) => {
    setSkills(skills.filter((s) => s !== skill));
  };

  const addEducation = () => {
    if (educationInput.trim() && !education.includes(educationInput.trim())) {
      setEducation([...education, educationInput.trim()]);
      setEducationInput("");
    }
  };

  const removeEducation = (edu: string) => {
    setEducation(education.filter((e) => e !== edu));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const formData: any = {
      name,
      email,
      password,
      confirmPassword,
    };

    if (role === "recruiter") {
      formData.companyName = companyName;
      formData.companySize = companySize;
      formData.industry = industry;
    } else {
      formData.skills = skills;
      formData.experience = experience;
      formData.education = education;
    }

    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error && (
        <div className="rounded-md bg-error/10 p-3 text-sm text-error border border-error/20">
          {error}
        </div>
      )}

      {/* Common Fields */}
      <div className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="name" className="text-foreground font-medium">Full Name *</Label>
          <Input
            id="name"
            type="text"
            placeholder="John Doe"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="h-11 transition-all focus:ring-2 focus:ring-primary/20"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="email" className="text-foreground font-medium">Email Address *</Label>
          <Input
            id="email"
            type="email"
            placeholder="name@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="h-11 transition-all focus:ring-2 focus:ring-primary/20"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="password" className="text-foreground font-medium">Password *</Label>
          <Input
            id="password"
            type="password"
            placeholder="Create a strong password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            minLength={6}
            className="h-11 transition-all focus:ring-2 focus:ring-primary/20"
          />
          <PasswordStrength password={password} />
        </div>

        <div className="space-y-2">
          <Label htmlFor="confirmPassword" className="text-foreground font-medium">Confirm Password *</Label>
          <Input
            id="confirmPassword"
            type="password"
            placeholder="Confirm your password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
            minLength={6}
            className={cn(
              "h-11 transition-all focus:ring-2 focus:ring-primary/20",
              confirmPassword &&
                password !== confirmPassword &&
                "border-error focus:ring-error/20"
            )}
          />
          {confirmPassword && password !== confirmPassword && (
            <p className="text-xs text-error">Passwords do not match</p>
          )}
        </div>
      </div>

      {/* Recruiter-specific Fields */}
      {role === "recruiter" && (
        <div className="space-y-4 pt-4 border-t">
          <div className="space-y-2">
            <Label htmlFor="companyName">Company Name *</Label>
            <Input
              id="companyName"
              type="text"
              placeholder="TechCorp Inc."
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              required
              className="transition-all focus:ring-2 focus:ring-primary/20"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="industry">Industry</Label>
            <Select value={industry} onValueChange={setIndustry}>
              <SelectTrigger className="transition-all focus:ring-2 focus:ring-primary/20">
                <SelectValue placeholder="Select industry" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="technology">Technology</SelectItem>
                <SelectItem value="finance">Finance</SelectItem>
                <SelectItem value="healthcare">Healthcare</SelectItem>
                <SelectItem value="education">Education</SelectItem>
                <SelectItem value="retail">Retail</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="companySize">Company Size</Label>
            <Select value={companySize} onValueChange={setCompanySize}>
              <SelectTrigger className="transition-all focus:ring-2 focus:ring-primary/20">
                <SelectValue placeholder="Select company size" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1-10">1-10 employees</SelectItem>
                <SelectItem value="11-50">11-50 employees</SelectItem>
                <SelectItem value="51-200">51-200 employees</SelectItem>
                <SelectItem value="201-500">201-500 employees</SelectItem>
                <SelectItem value="500+">500+ employees</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      )}

      {/* Candidate-specific Fields */}
      {role === "candidate" && (
        <div className="space-y-4 pt-4 border-t">
          <div className="space-y-2">
            <Label htmlFor="experience">Experience Level *</Label>
            <Select
              value={experience}
              onValueChange={setExperience}
              required
            >
              <SelectTrigger className="transition-all focus:ring-2 focus:ring-primary/20">
                <SelectValue placeholder="Select experience level" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="0-1 years">0-1 years</SelectItem>
                <SelectItem value="1-3 years">1-3 years</SelectItem>
                <SelectItem value="2-5 years">2-5 years</SelectItem>
                <SelectItem value="5+ years">5+ years</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="skills" className="text-foreground font-medium">Skills *</Label>
            <div className="flex flex-col sm:flex-row gap-2">
              <Input
                id="skills"
                type="text"
                placeholder="e.g., React, TypeScript, Node.js"
                value={skillInput}
                onChange={(e) => setSkillInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    addSkill();
                  }
                }}
                className="h-11 flex-1 transition-all focus:ring-2 focus:ring-primary/20"
              />
              <Button type="button" onClick={addSkill} variant="outline" className="w-full sm:w-auto">
                Add
              </Button>
            </div>
            {skills.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-2">
                {skills.map((skill) => (
                  <Badge
                    key={skill}
                    variant="secondary"
                    className="gap-1 pr-1 py-1"
                  >
                    <span>{skill}</span>
                    <button
                      type="button"
                      onClick={() => removeSkill(skill)}
                      className="ml-1 hover:text-error transition-colors"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </Badge>
                ))}
              </div>
            )}
            <p className="text-xs text-muted-foreground">
              Add at least one skill. Press Enter or click Add to add skills.
            </p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="education" className="text-foreground font-medium">Education</Label>
            <div className="flex flex-col sm:flex-row gap-2">
              <Input
                id="education"
                type="text"
                placeholder="e.g., BS Computer Science - MIT"
                value={educationInput}
                onChange={(e) => setEducationInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    addEducation();
                  }
                }}
                className="h-11 flex-1 transition-all focus:ring-2 focus:ring-primary/20"
              />
              <Button
                type="button"
                onClick={addEducation}
                variant="outline"
                className="w-full sm:w-auto"
              >
                Add
              </Button>
            </div>
            {education.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-2">
                {education.map((edu) => (
                  <Badge
                    key={edu}
                    variant="secondary"
                    className="gap-1 pr-1 py-1"
                  >
                    <span>{edu}</span>
                    <button
                      type="button"
                      onClick={() => removeEducation(edu)}
                      className="ml-1 hover:text-error transition-colors"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </Badge>
                ))}
              </div>
            )}
          </div>

          <div className="space-y-2">
            <Label>Resume (Optional)</Label>
            <div className="border-2 border-dashed rounded-md p-6 text-center hover:border-primary/50 transition-colors cursor-pointer">
              <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
              <p className="text-sm text-muted-foreground mb-1">
                Upload your resume
              </p>
              <p className="text-xs text-muted-foreground">
                PDF, DOC, DOCX up to 5MB
              </p>
            </div>
            <p className="text-xs text-muted-foreground">
              Resume upload feature coming soon. Your profile information will
              be used for now.
            </p>
          </div>
        </div>
      )}

      <Button
        type="submit"
        className="w-full font-semibold"
        size="lg"
        disabled={isLoading}
      >
        {isLoading ? "Creating account..." : "Create Account"}
      </Button>
    </form>
  );
}

