import { Github, Linkedin, Twitter } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export function Hero() {
  return (
    <section className="relative flex min-h-[calc(100vh-65px)] items-center justify-center overflow-hidden px-4 py-16 sm:py-24">
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-purple-500/20 via-blue-500/20 to-indigo-500/20 animated-gradient" />
      <div className="w-full max-w-3xl text-center">
        <div className="flex flex-col items-center gap-6">
          <div className="flex flex-col gap-4">
            <h1 className="font-black leading-tight tracking-[-0.033em] text-5xl md:text-6xl lg:text-7xl">
              I solve complex problems with clean code and intuitive design.
            </h1>
            <h2 className="text-lg font-normal leading-normal text-foreground/70 md:text-xl">
              John Doe, Full-Stack Developer
            </h2>
          </div>
          <div className="pt-2">
            <Button asChild size="lg" className="h-12 px-5 text-base font-bold tracking-[0.015em]">
              <Link href="#projects">View My Work</Link>
            </Button>
          </div>
          <div className="flex gap-4 pt-4">
            <a href="#" target="_blank" rel="noopener noreferrer" className="text-foreground/60 transition-colors hover:text-foreground">
              <Github className="h-6 w-6" />
              <span className="sr-only">GitHub</span>
            </a>
            <a href="#" target="_blank" rel="noopener noreferrer" className="text-foreground/60 transition-colors hover:text-foreground">
              <Linkedin className="h-6 w-6" />
              <span className="sr-only">LinkedIn</span>
            </a>
            <a href="#" target="_blank" rel="noopener noreferrer" className="text-foreground/60 transition-colors hover:text-foreground">
              <Twitter className="h-6 w-6" />
              <span className="sr-only">Twitter</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
