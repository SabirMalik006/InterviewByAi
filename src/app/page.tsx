import Link from "next/link";
import { Button } from "@/components/ui/button";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Brain, Users, BarChart3, Video } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function Home() {
  const features = [
    {
      icon: Brain,
      title: "AI Scoring",
      description: "Get instant, unbiased candidate assessments powered by advanced AI algorithms.",
    },
    {
      icon: Users,
      title: "Mock Interviews",
      description: "Practice makes perfect. Candidates can prepare with AI-powered mock interviews.",
    },
    {
      icon: BarChart3,
      title: "Recruiter Analytics",
      description: "Comprehensive dashboards and insights to help recruiters make data-driven decisions.",
    },
    {
      icon: Video,
      title: "Video Interviews",
      description: "Seamless video interview experience with recording, playback, and collaboration.",
    },
  ];

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="container py-12 sm:py-20 md:py-32 px-4 sm:px-6 lg:px-8">
          <div className="mx-auto flex max-w-[64rem] flex-col items-center gap-6 sm:gap-8 text-center">
            <h1 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl xl:text-7xl">
              AI-Powered Interview Platform
              <span className="block text-primary">for Smart Hiring</span>
            </h1>
            <p className="max-w-[42rem] leading-normal text-muted-foreground text-base sm:text-lg md:text-xl sm:leading-8 px-4">
              Conduct fair, fast, and intelligent interviews with AI or human interviewers.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
              <Link href="/auth/register?role=recruiter">
                <Button 
                  size="lg" 
                  variant="outline"
                  className="w-full sm:w-auto border-2 border-primary/20 text-primary hover:bg-primary hover:text-black transition-all duration-200 font-semibold"
                >
                  For Recruiters
                </Button>
              </Link>
              <Link href="/auth/register?role=candidate">
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="w-full sm:w-auto border-2 border-primary/20 text-primary hover:bg-primary hover:text-black transition-all duration-200 font-semibold"
                >
                  For Candidates
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="container py-20 md:py-32 px-4 sm:px-6 lg:px-8">
          <div className="mx-auto flex max-w-[64rem] flex-col items-center space-y-4 text-center mb-16">
            <h2 className="font-heading text-3xl font-bold leading-[1.1] sm:text-3xl md:text-4xl text-foreground">
              Powerful Features
            </h2>
            <p className="max-w-[42rem] leading-normal text-muted-foreground sm:text-lg sm:leading-7">
              Everything you need to streamline your hiring process and find the best talent.
            </p>
          </div>
          <div className="mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl w-full">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <Card key={feature.title} className="w-full transition-all duration-200 hover:shadow-lg hover:scale-[1.02]">
                  <CardHeader className="text-center">
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 mx-auto">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle className="text-xl text-foreground">{feature.title}</CardTitle>
                    <CardDescription className="mt-2 text-center">
                      {feature.description}
                    </CardDescription>
                  </CardHeader>
                </Card>
              );
            })}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

