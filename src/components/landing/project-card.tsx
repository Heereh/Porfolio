'use client';

import type { FC } from 'react';
import { useState, useEffect, useMemo } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ExternalLink, Github, ListChecks } from 'lucide-react';
import type { projectsData } from '@/lib/portfolio-data';
import { highlightSkills } from '@/ai/flows/highlight-skills-in-projects';
import { Skeleton } from '../ui/skeleton';

type Project = (typeof projectsData.projects)[0];

interface ProjectCardProps {
  project: Project;
}

export const ProjectCard: FC<ProjectCardProps> = ({ project }) => {
  const [highlightedDesc, setHighlightedDesc] = useState(project.description);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const getHighlightedText = async () => {
      setIsLoading(true);
      try {
        const result = await highlightSkills({ projectDescription: project.description });
        setHighlightedDesc(result.highlightedDescription);
      } catch (error) {
        console.error('Error highlighting skills:', error);
        setHighlightedDesc(project.description);
      } finally {
        setIsLoading(false);
      }
    };
    getHighlightedText();
  }, [project.description]);
  
  const renderedDescription = useMemo(() => {
    if (isLoading) {
        return <Skeleton className="h-20 w-full" />;
    }
    const parts = highlightedDesc.split(/(\[\[.*?\]\])/g);
    return parts.map((part, i) => {
      if (part.startsWith('[[') && part.endsWith(']]')) {
        return (
          <span key={i} className="font-medium bg-primary/20 text-foreground rounded-sm px-1 py-0.5">
            {part.slice(2, -2)}
          </span>
        );
      }
      return part;
    });
  }, [highlightedDesc, isLoading]);


  return (
    <Card className="flex h-full transform flex-col overflow-hidden shadow-lg transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl">
      <CardHeader className="p-0">
        {project.image && (
          <div className="aspect-video overflow-hidden">
            <Image
              src={project.image.imageUrl}
              alt={project.name}
              width={600}
              height={400}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              data-ai-hint={project.image.imageHint}
            />
          </div>
        )}
        <div className="p-6">
          <CardTitle className="font-headline text-2xl">{project.name}</CardTitle>
        </div>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col justify-between p-6 pt-0">
        <div>
          <div className="text-sm text-muted-foreground min-h-[5rem]">
            {renderedDescription}
          </div>

          <div className="mt-6">
            <h4 className="flex items-center gap-2 font-semibold text-foreground">
                <ListChecks className="h-5 w-5 text-primary"/>
                Características Destacadas
            </h4>
            <ul className="mt-2 list-disc list-inside space-y-1 text-sm text-muted-foreground">
              {project.features.map((feature, index) => (
                <li key={index}>{feature}</li>
              ))}
            </ul>
          </div>

          <div className="mt-6">
            <h4 className="font-semibold text-foreground">Tecnologías Utilizadas</h4>
            <div className="mt-2 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <Badge key={tech} variant="secondary">
                  {tech}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </CardContent>
      <CardFooter className="p-6 pt-0">
        <div className="flex w-full gap-4">
          <Button asChild className="flex-1">
            <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">
              <ExternalLink className="mr-2 h-4 w-4" /> Ver Demo
            </a>
          </Button>
          <Button variant="outline" asChild className="flex-1">
            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
              <Github className="mr-2 h-4 w-4" /> GitHub
            </a>
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
};
