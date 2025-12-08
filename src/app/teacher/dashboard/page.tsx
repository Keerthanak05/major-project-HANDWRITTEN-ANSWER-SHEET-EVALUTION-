'use client';

import { GradeSheetForm } from '@/components/teacher/grade-sheet-form';
import { gradedAssignments as initialGradedAssignments, teacherProfile } from '@/lib/data';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { useState, useEffect, useCallback } from 'react';
import { GradedAssignment } from '@/lib/data';

export default function TeacherDashboardPage() {
  const [assignments, setAssignments] = useState<GradedAssignment[]>(initialGradedAssignments);

  const handleAssignmentGraded = useCallback(() => {
    // This forces the component to re-read the updated data from the source
    setAssignments([...initialGradedAssignments]);
  }, []);

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="font-headline text-3xl font-bold">
          Welcome, {teacherProfile.name}!
        </h1>
        <p className="text-muted-foreground">
          Ready to streamline your grading process?
        </p>
      </div>

      <Tabs defaultValue="grade" className="w-full">
        <TabsList className="grid w-full grid-cols-2 md:w-[400px]">
          <TabsTrigger value="grade">Grade Sheet</TabsTrigger>
          <TabsTrigger value="history">History</TabsTrigger>
        </TabsList>
        <TabsContent value="grade">
          <GradeSheetForm onAssignmentGraded={handleAssignmentGraded} />
        </TabsContent>
        <TabsContent value="history">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline">Grading History</CardTitle>
              <CardDescription>A log of all recently graded assignments.</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Student</TableHead>
                    <TableHead>Assignment</TableHead>
                    <TableHead>Grade</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {assignments.map((assignment) => (
                    <TableRow key={assignment.id}>
                      <TableCell>{assignment.studentName}</TableCell>
                      <TableCell className="font-medium">
                        {assignment.assignmentName}
                      </TableCell>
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
                            <Link href={`/teacher/grades/${assignment.id}`}>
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
        </TabsContent>
      </Tabs>
    </div>
  );
}
