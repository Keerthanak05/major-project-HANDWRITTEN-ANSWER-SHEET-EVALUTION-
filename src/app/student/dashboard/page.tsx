'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { LearningPath } from '@/components/student/learning-path';
import { gradedAssignments as initialGradedAssignments, learningPath, studentProfile, GradedAssignment } from '@/lib/data';
import { ArrowRight } from 'lucide-react';
import { StudentChatbot } from '@/components/student/student-chatbot';
import Link from 'next/link';

export default function StudentDashboardPage() {
  const [gradedAssignments, setGradedAssignments] = useState<GradedAssignment[]>([]);

  useEffect(() => {
    // This effect will re-run when the underlying data is mutated,
    // ensuring the dashboard stays up-to-date.
    setGradedAssignments([...initialGradedAssignments]);
  }, []);

  // This is a simple trick to force a re-render when a new assignment is added
  // In a real app, this would be handled by a more robust state management library or data fetching strategy.
  useEffect(() => {
    const interval = setInterval(() => {
      if (gradedAssignments.length !== initialGradedAssignments.length) {
        setGradedAssignments([...initialGradedAssignments]);
      }
    }, 1000); // Check every second for changes
    return () => clearInterval(interval);
  }, [gradedAssignments.length]);


  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
      <div className="lg:col-span-2 flex flex-col gap-8">
        <div>
          <h1 className="font-headline text-3xl font-bold">Welcome, {studentProfile.name}!</h1>
          <p className="text-muted-foreground">Here's your learning journey and recent results.</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Your Learning Skills Path</CardTitle>
            <CardDescription>Track your progress and see what's next.</CardDescription>
          </CardHeader>
          <CardContent>
            <LearningPath items={learningPath} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Recent Results</CardTitle>
            <CardDescription>Review your latest graded assignments.</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Subject</TableHead>
                  <TableHead>Assignment</TableHead>
                  <TableHead>Grade</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {gradedAssignments.filter(a => a.studentName === studentProfile.name).slice(0, 4).map((assignment) => (
                  <TableRow key={assignment.id}>
                    <TableCell>{assignment.subject}</TableCell>
                    <TableCell className="font-medium">{assignment.assignmentName}</TableCell>
                    <TableCell>
                      <Badge
                        className={
                          assignment.grade.startsWith('A')
                            ? 'bg-green-500/20 text-green-700 dark:bg-green-500/10 dark:text-green-400'
                            : assignment.grade.startsWith('B')
                            ? 'bg-yellow-500/20 text-yellow-700 dark:bg-yellow-500/10 dark:text-yellow-400'
                            : 'bg-red-500/20 text-red-700 dark:bg-red-500/10 dark:text-red-400'
                        }
                      >
                        {assignment.grade}
                      </Badge>
                    </TableCell>
                    <TableCell>{assignment.date}</TableCell>
                    <TableCell className="text-right">
                        <Button variant="ghost" size="sm" asChild>
                            <Link href={`/student/grades/${assignment.id}`}>
                                View Details <ArrowRight className="ml-2 h-4 w-4" />
                            </Link>
                        </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
       <div className="lg:col-span-1 lg:sticky lg:top-20">
          <StudentChatbot />
      </div>
    </div>
  );
}
