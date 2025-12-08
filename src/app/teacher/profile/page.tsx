'use client'

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { teacherProfile } from '@/lib/data'
import { PlaceHolderImages } from '@/lib/placeholder-images'

export default function ProfilePage() {
    const teacherAvatar = PlaceHolderImages.find((img) => img.id === 'teacher-avatar');

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-headline text-3xl font-bold">My Profile</h1>
        <p className="text-muted-foreground">View and manage your personal information.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Personal Details</CardTitle>
          <CardDescription>Keep your profile information up to date.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
            <div className="flex items-center gap-4">
                 <Avatar className="h-20 w-20">
                    {teacherAvatar && <AvatarImage src={teacherAvatar.imageUrl} alt={teacherAvatar.description} />}
                    <AvatarFallback>{teacherProfile.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                    <h2 className="text-2xl font-bold">{teacherProfile.name}</h2>
                    <p className="text-muted-foreground">{teacherProfile.email}</p>
                </div>
            </div>
          <form className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input id="name" defaultValue={teacherProfile.name} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" defaultValue={teacherProfile.email} />
            </div>
            <Button>Update Profile</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
