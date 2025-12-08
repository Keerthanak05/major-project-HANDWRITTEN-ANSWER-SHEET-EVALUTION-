'use client';

import { useSidebar, SidebarTrigger } from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Link from 'next/link';
import { ThemeToggle } from './theme-toggle';
import { teacherProfile, studentProfile, users } from '@/lib/data';
import { usePathname } from 'next/navigation';

export function AppHeader() {
  const { isMobile } = useSidebar();
  const pathname = usePathname();
  
  const getProfileAndAvatar = () => {
    if (pathname.startsWith('/teacher')) {
        return {
            profile: teacherProfile,
            avatar: PlaceHolderImages.find((img) => img.id === 'teacher-avatar'),
            role: 'teacher'
        };
    }
    if (pathname.startsWith('/student')) {
        return {
            profile: studentProfile,
            avatar: PlaceHolderImages.find((img) => img.id === 'student-avatar'),
            role: 'student'
        };
    }
    if (pathname.startsWith('/admin')) {
        const adminUser = users.find(u => u.role === 'Admin');
        return {
            profile: adminUser || { name: 'Admin User', email: 'admin@example.com' },
            avatar: PlaceHolderImages.find((img) => img.id === 'user-avatar'),
            role: 'admin'
        };
    }
    return {
        profile: { name: 'User', email: 'user@example.com' },
        avatar: PlaceHolderImages.find((img) => img.id === 'user-avatar'),
        role: 'student'
    };
  }

  const { profile: userProfile, avatar: avatarImage, role } = getProfileAndAvatar();

  return (
    <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-sm sm:px-6">
      {isMobile && <SidebarTrigger />}
      <div className="flex-1">
        {/* We can add breadcrumbs or page titles here later */}
      </div>
      <ThemeToggle />
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" className="relative h-10 w-10 rounded-full">
            <Avatar className="h-10 w-10">
              {avatarImage && <AvatarImage src={avatarImage.imageUrl} alt="User Avatar" data-ai-hint={avatarImage.imageHint} />}
              <AvatarFallback>{userProfile.name.charAt(0)}</AvatarFallback>
            </Avatar>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-56" align="end" forceMount>
          <DropdownMenuLabel className="font-normal">
            <div className="flex flex-col space-y-1">
              <p className="text-sm font-medium leading-none">{userProfile.name}</p>
              <p className="text-xs leading-none text-muted-foreground">{userProfile.email}</p>
            </div>
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          {role !== 'admin' && (
            <DropdownMenuItem asChild>
              <Link href={`/${role}/profile`}>Profile</Link>
            </DropdownMenuItem>
          )}
          <DropdownMenuItem asChild>
            <Link href={`/${role}/settings`}>Settings</Link>
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem asChild>
            <Link href="/login">Log out</Link>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </header>
  );
}
