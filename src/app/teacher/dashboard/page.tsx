import { GradeSheetForm } from '@/components/teacher/grade-sheet-form';
import { UploadMaterialForm } from '@/components/teacher/upload-material-form';
import { gradedAssignments, teacherProfile } from '@/lib/data';
import {
  Card,
  CardContent,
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

export default function TeacherDashboardPage() {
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

      <Tabs defaultValue="grade">
        <TabsList className="grid w-full grid-cols-3 md:w-[400px]">
          <TabsTrigger value="grade">Grade Sheet</TabsTrigger>
          <TabsTrigger value="upload">Upload Material</TabsTrigger>
          <TabsTrigger value="history">History</TabsTrigger>
        </TabsList>
        <TabsContent value="grade">
          <GradeSheetForm />
        </TabsContent>
        <TabsContent value="upload">
          <UploadMaterialForm />
        </TabsContent>
        <TabsContent value="history">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline">Grading History</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Student</TableHead>
                    <TableHead>Assignment</TableHead>
                    <TableHead>Grade</TableHead>
                    <TableHead>Date</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {gradedAssignments.map((assignment) => (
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
