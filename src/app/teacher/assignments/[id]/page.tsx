
'use client';

import { useParams } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowRight, BookOpen } from 'lucide-react';
import { gradedAssignments } from '@/lib/data';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

// This is the same type from the assignments list page.
// In a real app, this would be in a shared types file.
type Assignment = {
  id: string;
  title: string;
  subject: string;
  class: string;
  submissions: number;
  dueDate: string;
};

// We need a list of assignments to find the title from the ID.
// In a real app, we'd fetch this from a DB.
const allAssignments: Assignment[] = [
    { id: '1', title: 'Thermodynamics Mid-term', subject: 'Mechanical Eng.', class: 'Year 2', submissions: 2, dueDate: '2023-10-15' },
    { id: '2', title: 'Circuit Analysis Quiz', subject: 'Electrical Eng.', class: 'Year 2', submissions: 1, dueDate: '2023-10-12' },
    { id: '3', title: 'Concrete Mix Design', subject: 'Civil Eng.', class: 'Year 3', submissions: 1, dueDate: '2023-10-10' },
    { id: '4', title: 'Lab Report 3', subject: 'Fluid Mechanics', class: 'Year 2', submissions: 1, dueDate: '2023-10-09' },
    { id: '5', title: 'Data Structures Assignment', subject: 'Computer Science', class: 'Year 2', submissions: 1, dueDate: '2023-10-05' },
    { id: '6', title: 'Quantum Physics Intro', subject: 'Physics', class: 'Year 1', submissions: 1, dueDate: '2023-10-02' },
];


export default function SubmissionsPage() {
  const params = useParams();
  const router = useRouter();
  const { id } = params;

  const assignment = allAssignments.find(a => a.id === id);

  if (!assignment) {
    return (
      <div className="text-center">
        <h1 className="text-2xl font-bold">Assignment Not Found</h1>
        <p className="text-muted-foreground">The requested assignment could not be found.</p>
        <Button onClick={() => router.back()} className="mt-4">Go Back</Button>
      </div>
    );
  }
  
  const submissions = gradedAssignments.filter(ga => ga.assignmentName === assignment.title);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-headline text-3xl font-bold">{assignment.title}</h1>
        <p className="text-muted-foreground">Viewing {submissions.length} submitted and graded assignments.</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BookOpen />
            Graded Submissions
          </CardTitle>
          <CardDescription>A list of all students who have received a grade for this assignment.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Student Name</TableHead>
                <TableHead>Grade</TableHead>
                <TableHead>Graded On</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {submissions.length > 0 ? submissions.map((sub) => (
                <TableRow key={sub.id}>
                  <TableCell className="font-medium">{sub.studentName}</TableCell>
                  <TableCell>
                    <Badge
                      className={
                        sub.grade.startsWith('A')
                          ? 'bg-green-500/20 text-green-700 dark:bg-green-500/10 dark:text-green-400'
                          : sub.grade.startsWith('B')
                          ? 'bg-yellow-500/20 text-yellow-700 dark:bg-yellow-500/10 dark:text-yellow-400'
                          : 'bg-red-500/20 text-red-700 dark:bg-red-500/10 dark:text-red-400'
                      }
                    >
                      {sub.grade}
                    </Badge>
                  </TableCell>
                  <TableCell>{sub.date}</TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="sm" asChild>
                      <Link href={`/teacher/grades/${sub.id}`}>
                        View Full Report <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </TableCell>
                </TableRow>
              )) : (
                <TableRow>
                    <TableCell colSpan={4} className="h-24 text-center">
                        No submissions have been graded for this assignment yet.
                    </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
