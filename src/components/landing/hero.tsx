import { Button } from '@/components/ui/button';
import { heroData } from '@/lib/portfolio-data';

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100vh-80px)] w-full items-center justify-center bg-background py-24"
    >
      <div className="container mx-auto text-center">
        <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl">
          {heroData.name}
        </h1>
        <p className="mt-4 font-headline text-lg text-primary md:text-xl lg:text-2xl">
          {heroData.title}: {heroData.subtitle}
        </p>
        <p className="mx-auto mt-6 max-w-2xl text-base text-muted-foreground md:text-lg">
          {heroData.introduction}
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button size="lg" asChild>
            <a href="#projects">{heroData.cta1}</a>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <a href="#contact">{heroData.cta2}</a>
          </Button>
        </div>
      </div>
    </section>
  );
}
