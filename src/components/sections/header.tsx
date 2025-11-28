import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Logo } from '@/components/logo';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu } from 'lucide-react';

export function Header() {
  const navLinks = [
    { href: '#about', label: 'About' },
    { href: '#projects', label: 'Projects' },
    { href: '#contact', label: 'Contact' },
  ];

  return (
    <div className="sticky top-0 z-50 w-full border-b border-foreground/10 bg-background/80 backdrop-blur-sm">
      <header className="mx-auto flex max-w-5xl items-center justify-between whitespace-nowrap px-4 py-3 sm:px-10">
        <Link href="/" className="flex items-center gap-4">
          <div className="h-6 w-6 text-primary">
            <Logo />
          </div>
          <h2 className="text-lg font-bold leading-tight tracking-[-0.015em] text-foreground">
            John Doe
          </h2>
        </Link>
        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-foreground/80 transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-2 md:flex">
          <Button asChild className="font-bold tracking-[0.015em]">
            <a href="/resume.pdf" download>
              Resume
            </a>
          </Button>
        </div>
        <div className="md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Open menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[280px] bg-background">
              <div className="mt-8 flex flex-col gap-8">
                <Link href="/" className="flex items-center gap-4">
                  <div className="h-6 w-6 text-primary">
                    <Logo />
                  </div>
                  <h2 className="text-lg font-bold tracking-[-0.015em] text-foreground">
                    John Doe
                  </h2>
                </Link>
                <nav className="flex flex-col gap-4">
                  {navLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="text-lg font-medium text-foreground/80 transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  ))}
                </nav>
                <Button asChild size="lg" className="font-bold tracking-[0.015em]">
                  <a href="/resume.pdf" download>
                    Resume
                  </a>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </header>
    </div>
  );
}
