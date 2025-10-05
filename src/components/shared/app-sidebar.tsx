'use client';

import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
} from '@/components/ui/sidebar';
import { Logo } from '@/components/shared/logo';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutGrid, Users, BookUser, GraduationCap, Settings, User } from 'lucide-react';

type NavLink = {
  href: string;
  label: string;
  icon: React.ElementType;
};

const navLinks: Record<'admin' | 'teacher' | 'student', NavLink[]> = {
  admin: [
    { href: '/admin/dashboard', label: 'Dashboard', icon: LayoutGrid },
    { href: '/admin/users', label: 'Users', icon: Users },
    { href: '/admin/settings', label: 'Settings', icon: Settings },
  ],
  teacher: [
    { href: '/teacher/dashboard', label: 'Dashboard', icon: LayoutGrid },
    { href: '/teacher/assignments', label: 'Assignments', icon: BookUser },
    { href: '/teacher/students', label: 'Students', icon: GraduationCap },
    { href: '/teacher/settings', label: 'Settings', icon: Settings },
  ],
  student: [
    { href: '/student/dashboard', label: 'Dashboard', icon: LayoutGrid },
    { href: '/student/grades', label: 'My Grades', icon: GraduationCap },
    { href: '/student/profile', label: 'Profile', icon: User },
    { href: '/student/settings', label: 'Settings', icon: Settings },
  ],
};

interface AppSidebarProps {
  role: 'admin' | 'teacher' | 'student';
}

export function AppSidebar({ role }: AppSidebarProps) {
  const pathname = usePathname();
  const links = navLinks[role];

  return (
    <Sidebar>
      <SidebarHeader>
        <Link href="/" className="flex items-center gap-2">
          <Logo className="h-8 w-8 text-primary" />
          <span className="font-headline text-xl font-bold">AutoGrade Pro</span>
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {links.map((link) => (
            <SidebarMenuItem key={link.href}>
              <Link href={link.href} passHref legacyBehavior>
                <SidebarMenuButton asChild isActive={pathname.startsWith(link.href)} tooltip={link.label}>
                  <a>
                    <link.icon />
                    <span>{link.label}</span>
                  </a>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
         {/* Can add footer items here if needed */}
      </SidebarFooter>
    </Sidebar>
  );
}
