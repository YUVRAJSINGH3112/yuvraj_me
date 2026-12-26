import Navbar from "@/components/pages/Navbar";
import { Card, CardContent, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Code2, ExternalLink, Github, Terminal } from "lucide-react";
import { profile } from "@/data/profile";
import { staticPageMetadata } from "@/lib/seo";

export const metadata = staticPageMetadata("/coding-stats");

const codingProfiles = [
  { name: "GitHub", url: profile.links.github, icon: Github, description: "Software projects and source code." },
  { name: "LeetCode", url: profile.links.leetcode, icon: Code2, description: "Data structures, algorithms and problem solving." },
  { name: "HackerRank", url: profile.links.hackerrank, icon: Terminal, description: "Programming challenges and coding practice." },
];

export default function CodingProfilesPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main id="main-content" className="mx-auto w-full max-w-3xl px-4 pb-16 pt-24 sm:px-6 lg:pt-30">
        <header className="mb-8">
          <h1 className="flex items-center gap-3 text-2xl font-extrabold tracking-tight sm:text-3xl">
            <Terminal className="size-7 text-chart-3 dark:text-chart-1" />
            Coding Profiles
          </h1>
          <div className="mt-3 h-0.5 w-16 rounded-full bg-linear-to-r from-chart-4 via-chart-2 to-chart-1" />
          <p className="mt-4 text-sm leading-6 text-muted-foreground sm:text-base">
            Explore my coding practice, open-source projects and problem-solving activity.
          </p>
        </header>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {codingProfiles.map(({ name, url, icon: Icon, description }) => (
            <Card key={name} className="transition-all duration-300 hover:border-chart-2/50 hover:shadow-lg">
              <CardContent className="flex flex-col gap-4">
                <Icon className="size-7 text-chart-3 dark:text-chart-1" />
                <CardTitle role="heading" aria-level={2} className="text-xl font-bold">{name}</CardTitle>
                <p className="text-muted-foreground">{description}</p>
                <Button variant="outline" asChild>
                  <a href={url} target="_blank" rel="noopener noreferrer">View {name} profile <ExternalLink /></a>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
}
