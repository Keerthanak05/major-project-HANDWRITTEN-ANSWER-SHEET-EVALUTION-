'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { studentBadges, gradedAssignments, studentProfile } from '@/lib/data';
import { Award, BrainCircuit, Puzzle, Sparkles, Target, Trophy, TrendingUp, Rocket } from 'lucide-react';
import { PerformanceChart } from '@/components/student/performance-chart';

const iconMap: { [key: string]: React.ElementType } = {
    Target,
    Award,
    TrendingUp,
    Rocket,
    Trophy,
    Sparkles,
};

export default function AnalyticsPage() {
    const studentAssignments = gradedAssignments.filter(a => a.studentName === studentProfile.name);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-headline text-3xl font-bold">Learning Hub</h1>
        <p className="text-muted-foreground">Your personal space for insights, challenges, and growth.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
            <Card>
                <CardHeader>
                <CardTitle>Performance Insights</CardTitle>
                <CardDescription>Your grade distribution across all assignments.</CardDescription>
                </CardHeader>
                <CardContent>
                    <PerformanceChart data={studentAssignments} />
                </CardContent>
            </Card>
        </div>
        <div className="lg:col-span-1">
            <Card>
                <CardHeader>
                <CardTitle className="flex items-center gap-2"><Puzzle /> Quizzes & Puzzles</CardTitle>
                <CardDescription>Challenge yourself and solidify your knowledge.</CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col items-center justify-center text-center p-8">
                    <BrainCircuit className="h-16 w-16 text-primary mb-4" />
                    <h3 className="text-lg font-semibold">Ready for a challenge?</h3>
                    <p className="text-muted-foreground text-sm mb-6">Test your understanding of recent topics with a quick quiz.</p>
                    <Button>Start Topic Quiz</Button>
                </CardContent>
            </Card>
        </div>
      </div>
      
      <Card>
        <CardHeader>
          <CardTitle>My Badges</CardTitle>
          <CardDescription>Celebrate your achievements and milestones.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 text-center">
            {studentBadges.map((badge) => {
              const Icon = iconMap[badge.icon] || Sparkles;
              return (
                <div key={badge.name} className="flex flex-col items-center gap-2">
                  <div className="flex h-20 w-20 items-center justify-center rounded-full bg-accent/50 border-2 border-accent text-accent">
                    <Icon className="h-10 w-10" />
                  </div>
                  <h3 className="font-semibold text-sm">{badge.name}</h3>
                  <p className="text-xs text-muted-foreground">{badge.description}</p>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
