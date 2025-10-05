import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { CheckCircle, Bot, Users, Gauge } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { Logo } from '@/components/shared/logo';

const features = [
  {
    icon: <Bot className="h-8 w-8 text-primary" />,
    title: 'AI-Powered Grading',
    description: 'Leverage Gemini to automate handwritten answer sheet evaluation with high accuracy.',
  },
  {
    icon: <CheckCircle className="h-8 w-8 text-primary" />,
    title: 'Seamless Uploads',
    description: 'Easily upload answer sheets via file or direct webcam capture for instant processing.',
  },
  {
    icon: <Gauge className="h-8 w-8 text-primary" />,
    title: 'Student Dashboards',
    description: 'Provide students with personalized dashboards to track progress and view detailed results.',
  },
  {
    icon: <Users className="h-8 w-8 text-primary" />,
    title: 'Admin Control',
    description: 'Manage all teacher and student accounts, monitor system usage, and ensure data integrity.',
  },
];

export default function LandingPage() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'landing-hero');

  return (
    <div className="flex min-h-screen flex-col">
      <header className="container mx-auto flex h-20 items-center justify-between px-4 md:px-6">
        <Link href="/" className="flex items-center gap-2">
          <Logo className="h-8 w-8 text-primary" />
          <span className="font-headline text-xl font-bold">AutoGrade Pro</span>
        </Link>
        <nav className="flex items-center gap-4">
          <Button variant="ghost" asChild>
            <Link href="/login">Log In</Link>
          </Button>
          <Button asChild>
            <Link href="/login">Get Started</Link>
          </Button>
        </nav>
      </header>

      <main className="flex-1">
        <section className="container mx-auto px-4 py-16 text-center md:py-24 lg:py-32">
          <div className="mx-auto max-w-3xl">
            <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">
              Grading, Reimagined.
            </h1>
            <p className="mt-4 text-lg text-muted-foreground md:text-xl">
              AutoGrade Pro uses cutting-edge AI to streamline your grading workflow, giving you more time to focus on what matters most: teaching.
            </p>
            <div className="mt-8 flex justify-center gap-4">
              <Button size="lg" asChild>
                <Link href="/login">Start Grading for Free</Link>
              </Button>
            </div>
          </div>
        </section>

        {heroImage && (
          <section className="container mx-auto px-4">
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl shadow-2xl">
              <Image
                src={heroImage.imageUrl}
                alt={heroImage.description}
                fill
                className="object-cover"
                data-ai-hint={heroImage.imageHint}
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
            </div>
          </section>
        )}

        <section className="container mx-auto px-4 py-16 md:py-24 lg:py-32">
          <div className="mb-12 text-center">
            <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">
              Why Choose AutoGrade Pro?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
              Discover the features that make grading faster, fairer, and more insightful.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => (
              <Card key={feature.title} className="text-center">
                <CardHeader>
                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                    {feature.icon}
                  </div>
                  <CardTitle className="font-headline">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t">
        <div className="container mx-auto flex flex-col items-center justify-between gap-4 px-4 py-8 md:flex-row md:px-6">
          <div className="flex items-center gap-2">
            <Logo className="h-6 w-6 text-foreground" />
            <span className="font-headline text-lg font-semibold">AutoGrade Pro</span>
          </div>
          <p className="text-sm text-muted-foreground">© {new Date().getFullYear()} AutoGrade Pro. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
