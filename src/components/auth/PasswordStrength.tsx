"use client";

import { cn } from "@/lib/utils";

interface PasswordStrengthProps {
  password: string;
}

export default function PasswordStrength({ password }: PasswordStrengthProps) {
  const getStrength = (pwd: string): {
    score: number;
    label: string;
    color: string;
  } => {
    if (!pwd) return { score: 0, label: "", color: "" };

    let score = 0;
    if (pwd.length >= 8) score++;
    if (pwd.length >= 12) score++;
    if (/[a-z]/.test(pwd) && /[A-Z]/.test(pwd)) score++;
    if (/\d/.test(pwd)) score++;
    if (/[^a-zA-Z\d]/.test(pwd)) score++;

    if (score <= 1) return { score, label: "Weak", color: "bg-error" };
    if (score <= 3) return { score, label: "Medium", color: "bg-warning" };
    return { score, label: "Strong", color: "bg-success" };
  };

  const { score, label, color } = getStrength(password);

  if (!password) return null;

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-xs">
        <span className="text-muted-foreground">Password strength</span>
        <span
          className={cn(
            "font-medium",
            score <= 1 && "text-error",
            score > 1 && score <= 3 && "text-warning",
            score > 3 && "text-success"
          )}
        >
          {label}
        </span>
      </div>
      <div className="flex gap-1 h-1.5">
        {[1, 2, 3, 4, 5].map((level) => (
          <div
            key={level}
            className={cn(
              "flex-1 rounded-full transition-colors",
              level <= score
                ? color
                : "bg-muted"
            )}
          />
        ))}
      </div>
    </div>
  );
}

