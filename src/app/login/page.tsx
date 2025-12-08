'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Logo } from '@/components/shared/logo';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const router = useRouter();

  const handleLogin = (role: 'teacher' | 'student' | 'admin') => {
    // In a real app, you'd perform authentication here
    router.push(`/${role}/dashboard`);
  };

  const LoginForm = ({ role }: { role: 'teacher' | 'student' | 'admin' }) => (
    <CardContent className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor={`${role}-email`}>Email</Label>
        <Input id={`${role}-email`} type="email" placeholder="m@example.com" required />
      </div>
      <div className="space-y-2">
        <Label htmlFor={`${role}-password`}>Password</Label>
        <Input id={`${role}-password`} type="password" required />
      </div>
      <CardFooter className="flex flex-col gap-4 p-0 pt-4">
        <Button className="w-full" onClick={() => handleLogin(role)}>
          Sign in as {role.charAt(0).toUpperCase() + role.slice(1)}
        </Button>
        <p className="text-center text-sm text-muted-foreground">
          Don't have an account?{' '}
          <Link href="/signup" className="underline hover:text-primary">
            Sign up
          </Link>
        </p>
      </CardFooter>
    </CardContent>
  );

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <Link href="/" className="inline-flex items-center gap-2">
            <Logo className="h-10 w-10 text-primary" />
            <h1 className="font-headline text-3xl font-bold">AutoGrade</h1>
          </Link>
        </div>
        <Tabs defaultValue="teacher" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="teacher">Teacher</TabsTrigger>
            <TabsTrigger value="student">Student</TabsTrigger>
            <TabsTrigger value="admin">Admin</TabsTrigger>
          </TabsList>
          <TabsContent value="teacher">
            <Card>
              <CardHeader>
                <CardTitle className="font-headline">Teacher Login</CardTitle>
                <CardDescription>Access your dashboard to manage and grade assignments.</CardDescription>
              </CardHeader>
              <LoginForm role="teacher" />
            </Card>
          </TabsContent>
          <TabsContent value="student">
            <Card>
              <CardHeader>
                <CardTitle className="font-headline">Student Login</CardTitle>
                <CardDescription>View your grades, feedback, and learning path.</CardDescription>
              </CardHeader>
              <LoginForm role="student" />
            </Card>
          </TabsContent>
          <TabsContent value="admin">
            <Card>
              <CardHeader>
                <CardTitle className="font-headline">Admin Login</CardTitle>
                <CardDescription>Manage the system, users, and data.</CardDescription>
              </CardHeader>
              <LoginForm role="admin" />
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
