
'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MoreHorizontal } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';
import { gradedAssignments } from '@/lib/data';

type Assignment = {
  id: string;
  title: string;
  subject: string;
  class: string;
  submissions: number;
  dueDate: string;
};

const initialAssignments: Assignment[] = [
  { id: '1', title: 'Thermodynamics Mid-term', subject: 'Mechanical Eng.', class: 'Year 2', submissions: gradedAssignments.filter(s => s.assignmentName === 'Thermodynamics Mid-term').length, dueDate: '2023-10-15' },
  { id: '2', title: 'Circuit Analysis Quiz', subject: 'Electrical Eng.', class: 'Year 2', submissions: gradedAssignments.filter(s => s.assignmentName === 'Circuit Analysis Quiz').length, dueDate: '2023-10-12' },
  { id: '3', title: 'Concrete Mix Design', subject: 'Civil Eng.', class: 'Year 3', submissions: gradedAssignments.filter(s => s.assignmentName === 'Concrete Mix Design').length, dueDate: '2023-10-10' },
  { id: '4', title: 'Lab Report 3', subject: 'Fluid Mechanics', class: 'Year 2', submissions: gradedAssignments.filter(s => s.assignmentName === 'Lab Report 3').length, dueDate: '2023-10-09' },
  { id: '5', title: 'Data Structures Assignment', subject: 'Computer Science', class: 'Year 2', submissions: gradedAssignments.filter(s => s.assignmentName === 'Data Structures Assignment').length, dueDate: '2023-10-05' },
  { id: '6', title: 'Quantum Physics Intro', subject: 'Physics', class: 'Year 1', submissions: gradedAssignments.filter(s => s.assignmentName === 'Quantum Physics Intro').length, dueDate: '2023-10-02' },
];

export default function AssignmentsPage() {
  const { toast } = useToast();
  const router = useRouter();
  const [assignments, setAssignments] = useState<Assignment[]>(initialAssignments);
  const [editingAssignment, setEditingAssignment] = useState<Assignment | null>(null);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [assignmentToDelete, setAssignmentToDelete] = useState<Assignment | null>(null);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);

  const handleOpenEditDialog = (assignment: Assignment) => {
    setEditingAssignment(assignment);
    setIsEditDialogOpen(true);
  };

  const handleSaveEdit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!editingAssignment) return;

    const formData = new FormData(e.currentTarget);
    const updatedAssignment = {
      ...editingAssignment,
      title: formData.get('title') as string,
      subject: formData.get('subject') as string,
      class: formData.get('class') as string,
      dueDate: formData.get('dueDate') as string,
    };

    setAssignments(
      assignments.map((a) => (a.id === updatedAssignment.id ? updatedAssignment : a))
    );
    toast({ title: 'Assignment Updated', description: 'The assignment details have been saved.' });
    setIsEditDialogOpen(false);
  };

  const handleOpenDeleteDialog = (assignment: Assignment) => {
    setAssignmentToDelete(assignment);
    setIsDeleteDialogOpen(true);
  };

  const handleDelete = () => {
    if (!assignmentToDelete) return;
    setAssignments(assignments.filter((a) => a.id !== assignmentToDelete.id));
    toast({ title: 'Assignment Deleted', description: `${assignmentToDelete.title} has been removed.`, variant: 'destructive' });
    setIsDeleteDialogOpen(false);
  };

  const handleViewSubmissions = (assignment: Assignment) => {
    router.push(`/teacher/assignments/${assignment.id}`);
  };

  return (
    <div className="space-y-8">
       <div>
        <h1 className="font-headline text-3xl font-bold">Assignments</h1>
        <p className="text-muted-foreground">Manage and track all your assignments.</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>All Assignments</CardTitle>
          <CardDescription>A list of all created assignments.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Title</TableHead>
                <TableHead>Subject</TableHead>
                <TableHead>Class</TableHead>
                <TableHead>Submissions</TableHead>
                <TableHead>Due Date</TableHead>
                <TableHead><span className="sr-only">Actions</span></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {assignments.map((assignment) => (
                <TableRow key={assignment.id}>
                  <TableCell className="font-medium">{assignment.title}</TableCell>
                  <TableCell>{assignment.subject}</TableCell>
                  <TableCell>{assignment.class}</TableCell>
                  <TableCell>
                    <Badge variant="secondary">{assignment.submissions}</Badge>
                  </TableCell>
                  <TableCell>{assignment.dueDate}</TableCell>
                  <TableCell>
                  <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button aria-haspopup="true" size="icon" variant="ghost">
                          <MoreHorizontal className="h-4 w-4" />
                          <span className="sr-only">Toggle menu</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => handleViewSubmissions(assignment)}>View Submissions</DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleOpenEditDialog(assignment)}>Edit</DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive" onClick={() => handleOpenDeleteDialog(assignment)}>Delete</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
      
      {/* Edit Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Assignment</DialogTitle>
            <DialogDescription>Update the details for this assignment.</DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSaveEdit}>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="title" className="text-right">Title</Label>
                <Input id="title" name="title" defaultValue={editingAssignment?.title} className="col-span-3" required />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="subject" className="text-right">Subject</Label>
                <Input id="subject" name="subject" defaultValue={editingAssignment?.subject} className="col-span-3" required />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="class" className="text-right">Class</Label>
                <Input id="class" name="class" defaultValue={editingAssignment?.class} className="col-span-3" required />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="dueDate" className="text-right">Due Date</Label>
                <Input id="dueDate" name="dueDate" type="date" defaultValue={editingAssignment?.dueDate} className="col-span-3" required />
              </div>
            </div>
            <DialogFooter>
              <Button type="button" variant="ghost" onClick={() => setIsEditDialogOpen(false)}>Cancel</Button>
              <Button type="submit">Save Changes</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
      
      {/* Delete Confirmation Dialog */}
      <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the assignment titled "{assignmentToDelete?.title}".
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
