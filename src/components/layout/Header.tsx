"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { LogOut, User } from "lucide-react";

interface HeaderProps {
  user?: {
    name: string;
    email: string;
    role: "recruiter" | "candidate";
  };
}

export default function Header({ user }: HeaderProps) {
  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem("user");
    router.push("/");
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-surface/95 backdrop-blur supports-[backdrop-filter]:bg-surface/60">
      <div className="container flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center space-x-2">
          <span className="text-xl sm:text-2xl font-bold text-primary">SmartHire</span>
        </Link>

        {/* User Menu */}
        {user ? (
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-2 text-sm">
              <User className="h-4 w-4 text-muted-foreground" />
              <span className="text-muted-foreground">{user.name}</span>
              <span className="text-muted-foreground">•</span>
              <span className="capitalize text-muted-foreground">{user.role}</span>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleLogout}
              className="gap-2"
            >
              <LogOut className="h-4 w-4" />
              <span className="hidden sm:inline">Logout</span>
            </Button>
          </div>
        ) : (
          <div className="flex items-center gap-2 sm:gap-4">
            <Link href="/auth/login">
              <Button 
                variant="outline" 
                size="sm"
                className="text-xs sm:text-sm border-2 border-primary/20 text-primary hover:bg-primary hover:text-black transition-all duration-200 font-semibold px-3 sm:px-4"
              >
                Login
              </Button>
            </Link>
            <Link href="/auth/register">
              <Button 
                variant="outline" 
                size="sm"
                className="text-xs sm:text-sm border-2 border-primary/20 text-primary hover:bg-primary hover:text-black transition-all duration-200 font-semibold px-3 sm:px-4"
              >
                Sign Up
              </Button>
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}

