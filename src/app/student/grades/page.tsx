import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowRight, FileText } from 'lucide-react';
import { gradedAssignments, studentProfile } from '@/lib/data';
import Link from 'next/link';

export default function GradesPage() {
  const studentAssignments = gradedAssignments.filter(a => a.studentName === studentProfile.name);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-headline text-3xl font-bold">My Grades</h1>
        <p className="text-muted-foreground">A complete history of all your graded assignments.</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText />
            All Graded Assignments
          </CardTitle>
          <CardDescription>Review your performance across all subjects.</CardDescription>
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
              {studentAssignments.map((assignment) => (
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
  );
}
