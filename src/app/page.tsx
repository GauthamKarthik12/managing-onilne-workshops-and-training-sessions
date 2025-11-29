import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Logo } from '@/components/logo';
import { ArrowRight } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="p-4 flex justify-start">
        <Link href="/" className="flex items-center gap-2">
          <Logo className="w-8 h-8" />
          <span className="font-bold text-xl text-primary">SkillMapper</span>
        </Link>
      </header>
      <main className="flex-1 flex items-center justify-center">
        <section className="text-center px-4">
          <h1 className="text-4xl md:text-6xl font-bold font-headline text-primary tracking-tight">
            Map Your Future, Master Your Skills.
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-foreground/80">
            SkillMapper offers personalized workshop recommendations to guide your learning journey and help you achieve your career goals.
          </p>
          <div className="mt-8">
            <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
              <Link href="/login">
                Get Started
                <ArrowRight className="ml-2" />
              </Link>
            </Button>
          </div>
        </section>
      </main>
      <footer className="p-4 text-center text-sm text-foreground/60">
        <p>&copy; {new Date().getFullYear()} SkillMapper. All rights reserved.</p>
      </footer>
    </div>
  );
}
