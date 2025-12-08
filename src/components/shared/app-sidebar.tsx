'use client';

import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarMenuBadge,
} from '@/components/ui/sidebar';
import { Logo } from '@/components/shared/logo';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutGrid, Users, BookUser, GraduationCap, Settings, User, Puzzle } from 'lucide-react';

type NavLink = {
  href: string;
  label: string;
  icon: React.ElementType;
  badge?: string;
  badgeColor?: string;
};

const navLinks: Record<'admin' | 'teacher' | 'student', NavLink[]> = {
  admin: [
    { href: '/admin/dashboard', label: 'Dashboard', icon: LayoutGrid },
    { href: '/admin/settings', label: 'Settings', icon: Settings },
  ],
  teacher: [
    { href: '/teacher/dashboard', label: 'Dashboard', icon: LayoutGrid },
    { href: '/teacher/assignments', label: 'Assignments', icon: BookUser },
    { href: '/teacher/students', label: 'Roster', icon: GraduationCap, badge: 'New', badgeColor: 'bg-red-500 text-white' },
    { href: '/teacher/settings', label: 'Settings', icon: Settings },
  ],
  student: [
    { href: '/student/dashboard', label: 'Dashboard', icon: LayoutGrid },
    { href: '/student/grades', label: 'My Grades', icon: GraduationCap },
    { href: '/student/analytics', label: 'Learning Hub', icon: Puzzle },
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
          <span className="font-headline text-xl font-bold">AutoGrade</span>
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {links.map((link) => {
            const isActive = pathname.startsWith(link.href);

            return (
              <SidebarMenuItem key={link.href}>
                <SidebarMenuButton
                  asChild
                  isActive={isActive}
                  tooltip={link.label}
                >
                  <Link href={link.href}>
                    <link.icon />
                    <span>{link.label}</span>
                  </Link>
                </SidebarMenuButton>
                {link.badge && (
                    <SidebarMenuBadge className={link.badgeColor}>
                        {link.badge}
                    </SidebarMenuBadge>
                )}
              </SidebarMenuItem>
            );
          })}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
         {/* Can add footer items here if needed */}
      </SidebarFooter>
    </Sidebar>
  );
}