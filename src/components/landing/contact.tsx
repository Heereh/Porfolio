import { contactData } from '@/lib/portfolio-data';
import { Button } from '@/components/ui/button';
import { Github, Linkedin, Mail } from 'lucide-react';

export function Contact() {
  return (
    <section id="contact" className="py-24 sm:py-32">
      <div className="container mx-auto">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {contactData.title}
          </h2>
          <p className="mt-6 text-lg text-muted-foreground">
            {contactData.body}
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-6 sm:flex-row">
            <Button variant="ghost" asChild>
                <a href={`mailto:${contactData.email}`} className="flex items-center gap-2">
                    <Mail className="h-5 w-5" />
                    {contactData.email}
                </a>
            </Button>
            <Button variant="ghost" asChild>
                <a href={contactData.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                    <Linkedin className="h-5 w-5" />
                    LinkedIn
                </a>
            </Button>
            <Button variant="ghost" asChild>
                <a href={contactData.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                    <Github className="h-5 w-5" />
                    GitHub
                </a>
            </Button>
          </div>
          <div className="mt-12">
            <Button size="lg" asChild className="bg-accent text-accent-foreground hover:bg-accent/90">
                <a href={`mailto:${contactData.email}`}>{contactData.cta}</a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
