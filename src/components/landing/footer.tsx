import { heroData } from '@/lib/portfolio-data';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-secondary">
      <div className="container mx-auto py-6 text-center text-muted-foreground">
        <p>&copy; {currentYear} {heroData.name}. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
}
