import { aboutData } from '@/lib/portfolio-data';

export function About() {
  return (
    <section id="about" className="bg-secondary py-24 sm:py-32">
      <div className="container mx-auto">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {aboutData.title}
          </h2>
          <div className="mt-8 space-y-6 text-lg text-muted-foreground">
            <p>{aboutData.body1}</p>
            <p>{aboutData.body2}</p>
            <div className="rounded-lg border bg-card p-6 text-card-foreground shadow-sm">
                <h3 className="font-headline text-xl font-semibold text-primary">{aboutData.skillsTitle}</h3>
                <p className="mt-2 text-muted-foreground">
                    Tengo una sólida experiencia trabajando con <strong className="font-semibold text-foreground">React</strong> para la construcción de interfaces, <strong className="font-semibold text-foreground">Node.js</strong> y <strong className="font-semibold text-foreground">Express</strong> para la creación de APIs RESTful, y un profundo dominio de <strong className="font-semibold text-foreground">HTML5</strong>, <strong className="font-semibold text-foreground">CSS3</strong> y <strong className="font-semibold text-foreground">JavaScript</strong> para dar vida a cualquier diseño.
                </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
