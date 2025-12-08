'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Users, User, ClipboardCheck, MoreHorizontal, UserPlus, BookCopy } from 'lucide-react';
import { adminStats as initialAdminStats, users as initialUsers, User as UserType, gradedAssignments as allGradedAssignments } from '@/lib/data';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function AdminDashboardPage() {
  const [users, setUsers] = useState<UserType[]>(initialUsers);
  const [adminStats, setAdminStats] = useState(initialAdminStats);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<UserType | null>(null);
  const [deleteConfirmationOpen, setDeleteConfirmationOpen] = useState(false);
  const [userToDelete, setUserToDelete] = useState<UserType | null>(null);

  useEffect(() => {
    // In a real app, this data would be fetched.
    // For now, this ensures the stats are in sync with the initial data.
    setAdminStats({
      totalUsers: initialUsers.length,
      teachers: initialUsers.filter(u => u.role === 'Teacher').length,
      students: initialUsers.filter(u => u.role === 'Student').length,
      assessmentsGraded: allGradedAssignments.length,
    });
  }, []);

  const stats = [
    { label: 'Total Users', value: adminStats.totalUsers, icon: Users },
    { label: 'Teachers', value: adminStats.teachers, icon: User },
    { label: 'Students', value: adminStats.students, icon: User },
    { label: 'Assessments Graded', value: adminStats.assessmentsGraded, icon: ClipboardCheck },
  ];

  const handleOpenDialog = (user: UserType | null = null) => {
    setEditingUser(user);
    setDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setEditingUser(null);
    setDialogOpen(false);
  };

  const handleSaveUser = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const updatedUser = {
      id: editingUser ? editingUser.id : (users.length + 1).toString(),
      name: formData.get('name') as string,
      email: formData.get('email') as string,
      role: formData.get('role') as 'Teacher' | 'Student' | 'Admin',
      status: formData.get('status') as 'Active' | 'Inactive',
    };

    let newUsers: UserType[];
    if (editingUser) {
      newUsers = users.map((u) => (u.id === updatedUser.id ? updatedUser : u));
    } else {
      newUsers = [...users, updatedUser];
    }
    setUsers(newUsers);

    // Update stats
    setAdminStats({
        ...adminStats,
        totalUsers: newUsers.length,
        teachers: newUsers.filter(u => u.role === 'Teacher').length,
        students: newUsers.filter(u => u.role === 'Student').length,
    });

    handleCloseDialog();
  };

  const confirmDeleteUser = (user: UserType) => {
    setUserToDelete(user);
    setDeleteConfirmationOpen(true);
  };

  const handleDeleteUser = () => {
    if (!userToDelete) return;

    const newUsers = users.filter((u) => u.id !== userToDelete.id);
    setUsers(newUsers);
     // Update stats
     setAdminStats({
        ...adminStats,
        totalUsers: newUsers.length,
        teachers: newUsers.filter(u => u.role === 'Teacher').length,
        students: newUsers.filter(u => u.role === 'Student').length,
    });
    setDeleteConfirmationOpen(false);
    setUserToDelete(null);
  };

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="font-headline text-3xl font-bold">Admin Dashboard</h1>
        <p className="text-muted-foreground">System overview and user management.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.label}</CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        <Card className="xl:col-span-2">
            <CardHeader className="flex flex-row items-center justify-between">
                <div>
                    <CardTitle className="font-headline">User Management</CardTitle>
                    <CardDescription>Add, edit, or remove system users.</CardDescription>
                </div>
                <Button onClick={() => handleOpenDialog()}>
                    <UserPlus className="mr-2 h-4 w-4" /> Add User
                </Button>
            </CardHeader>
            <CardContent>
            <Table>
                <TableHeader>
                <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead className="hidden sm:table-cell">Email</TableHead>
                    <TableHead>Role</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>
                    <span className="sr-only">Actions</span>
                    </TableHead>
                </TableRow>
                </TableHeader>
                <TableBody>
                {users.map((user) => (
                    <TableRow key={user.id}>
                    <TableCell className="font-medium">{user.name}</TableCell>
                    <TableCell className="hidden sm:table-cell">{user.email}</TableCell>
                    <TableCell>
                        <Badge variant={user.role === 'Teacher' ? 'secondary' : 'outline'} className="capitalize">
                        {user.role}
                        </Badge>
                    </TableCell>
                    <TableCell>
                        <Badge variant={user.status === 'Active' ? 'default' : 'destructive'} className={user.status === 'Active' ? 'bg-green-500/20 text-green-700 dark:bg-green-500/10 dark:text-green-400' : 'bg-red-500/20 text-red-700 dark:bg-red-500/10 dark:text-red-400'}>
                        {user.status}
                        </Badge>
                    </TableCell>
                    <TableCell>
                        <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button aria-haspopup="true" size="icon" variant="ghost">
                            <MoreHorizontal className="h-4 w-4" />
                            <span className="sr-only">Toggle menu</span>
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => handleOpenDialog(user)}>Edit</DropdownMenuItem>
                            <DropdownMenuItem onClick={() => confirmDeleteUser(user)} className="text-destructive">Delete</DropdownMenuItem>
                        </DropdownMenuContent>
                        </DropdownMenu>
                    </TableCell>
                    </TableRow>
                ))}
                </TableBody>
            </Table>
            </CardContent>
        </Card>

        <Card className="xl:col-span-1">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 font-headline">
              <BookCopy />
              Grading History
            </CardTitle>
            <CardDescription>A log of all recently graded assignments across the system.</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Student</TableHead>
                    <TableHead>Assignment</TableHead>
                    <TableHead className="text-right">Grade</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {allGradedAssignments.slice(0, 5).map((assignment) => (
                    <TableRow key={assignment.id}>
                      <TableCell>{assignment.studentName}</TableCell>
                      <TableCell className="font-medium">
                        {assignment.assignmentName}
                      </TableCell>
                      <TableCell className="text-right">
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
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
          </CardContent>
        </Card>
      </div>
      
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>{editingUser ? 'Edit User' : 'Add New User'}</DialogTitle>
            <DialogDescription>
              {editingUser ? 'Update the user details below.' : 'Enter the details of the new user below.'}
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSaveUser}>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="name" className="text-right">Name</Label>
                <Input id="name" name="name" defaultValue={editingUser?.name || ''} className="col-span-3" required/>
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="email" className="text-right">Email</Label>
                <Input id="email" name="email" type="email" defaultValue={editingUser?.email || ''} className="col-span-3" required/>
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="role" className="text-right">Role</Label>
                <Select name="role" defaultValue={editingUser?.role || 'Student'}>
                    <SelectTrigger className="col-span-3">
                        <SelectValue placeholder="Select a role" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="Admin">Admin</SelectItem>
                        <SelectItem value="Teacher">Teacher</SelectItem>
                        <SelectItem value="Student">Student</SelectItem>
                    </SelectContent>
                </Select>
              </div>
               <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="status" className="text-right">Status</Label>
                <Select name="status" defaultValue={editingUser?.status || 'Active'}>
                    <SelectTrigger className="col-span-3">
                        <SelectValue placeholder="Select a status" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="Active">Active</SelectItem>
                        <SelectItem value="Inactive">Inactive</SelectItem>
                    </SelectContent>
                </Select>
              </div>
            </div>
            <DialogFooter>
              <Button type="button" variant="ghost" onClick={handleCloseDialog}>Cancel</Button>
              <Button type="submit">{editingUser ? 'Save Changes' : 'Add User'}</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <AlertDialog open={deleteConfirmationOpen} onOpenChange={setDeleteConfirmationOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the user account
              for <span className="font-semibold">{userToDelete?.name}</span> and remove their data from our servers.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDeleteUser} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

    