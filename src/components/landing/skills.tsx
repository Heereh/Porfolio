import { skillsData } from '@/lib/portfolio-data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  IconJavascript,
  IconTypescript,
  IconHtml5,
  IconCss3,
  IconReact,
  IconRedux,
  IconTailwind,
  IconNodejs,
  IconExpress,
  IconGit,
  IconGithub,
  IconMongodb,
} from '@/components/icons';
import { Layers, SlidersHorizontal, Code, Wrench } from 'lucide-react';

const iconMap: Record<string, React.ElementType> = {
  JavaScript: IconJavascript,
  TypeScript: IconTypescript,
  HTML5: IconHtml5,
  CSS3: IconCss3,
  React: IconReact,
  Redux: IconRedux,
  Tailwind: IconTailwind,
  'Responsive Design': Layers,
  'Node.js': IconNodejs,
  Express: IconExpress,
  Git: IconGit,
  GitHub: IconGithub,
  npm: Wrench,
  'REST APIs': SlidersHorizontal,
  MongoDB: IconMongodb,
};

const categoryIconMap: Record<string, React.ElementType> = {
    'Lenguajes': Code,
    'Frontend': Layers,
    'Backend': SlidersHorizontal,
    'Herramientas y Otros': Wrench,
};


export function Skills() {
  return (
    <section id="skills" className="bg-secondary py-24 sm:py-32">
      <div className="container mx-auto">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {skillsData.title}
          </h2>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {skillsData.categories.map((category) => {
            const CategoryIcon = categoryIconMap[category.name] || Wrench;
            return(
            <Card key={category.name} className="shadow-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
              <CardHeader>
                <CardTitle className="flex items-center gap-3 font-headline text-2xl">
                    <CategoryIcon className="h-7 w-7 text-primary" />
                    {category.name}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-4">
                  {category.skills.map((skill) => {
                    const Icon = iconMap[skill] || Layers;
                    return (
                      <li key={skill} className="flex items-center gap-3">
                        <Icon className="h-6 w-6 text-muted-foreground" />
                        <span className="text-foreground">{skill}</span>
                      </li>
                    );
                  })}
                </ul>
              </CardContent>
            </Card>
          )})}
        </div>
      </div>
    </section>
  );
}
