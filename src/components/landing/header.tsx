'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu, Code2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { heroData } from '@/lib/portfolio-data';
import { ThemeToggle } from '../theme-toggle';

const navLinks = [
  { href: '#about', label: 'Sobre Mí' },
  { href: '#projects', label: 'Proyectos' },
  { href: '#skills', label: 'Habilidades' },
  { href: '#contact', label: 'Contacto' },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [isSheetOpen, setIsSheetOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeSheet = () => setIsSheetOpen(false);

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full transition-all duration-300',
        scrolled
          ? 'bg-background/80 backdrop-blur-sm shadow-md'
          : 'bg-transparent'
      )}
    >
      <div className="container mx-auto flex h-20 items-center justify-between">
        <a href="#" className="flex items-center gap-2 font-headline text-xl font-bold">
          <Code2 className="h-6 w-6 text-primary" />
          <span>{heroData.name}</span>
        </a>

        <nav className="hidden items-center gap-2 md:flex">
          {navLinks.map((link) => (
            <Button key={link.href} variant="ghost" asChild>
              <a href={link.href}>{link.label}</a>
            </Button>
          ))}
          <ThemeToggle />
          <Button asChild>
            <a href="#contact">{heroData.cta2}</a>
          </Button>
        </nav>

        <div className="md:hidden">
          <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Abrir menú</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[280px]">
              <div className="flex flex-col space-y-4 p-4">
                 <a href="#" onClick={closeSheet} className="flex items-center gap-2 font-headline text-lg font-bold mb-4">
                  <Code2 className="h-5 w-5 text-primary" />
                  <span>{heroData.name}</span>
                </a>
                {navLinks.map((link) => (
                  <Button key={link.href} variant="ghost" className="justify-start" asChild>
                    <a href={link.href} onClick={closeSheet}>{link.label}</a>
                  </Button>
                ))}
                 <div className="flex items-center justify-between">
                  <span>Cambiar tema</span>
                  <ThemeToggle />
                </div>
                <Button asChild>
                  <a href="#contact" onClick={closeSheet}>{heroData.cta2}</a>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
