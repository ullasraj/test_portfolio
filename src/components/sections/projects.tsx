import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { placeholderImages } from '@/lib/placeholder-images';
import { ArrowRight, Github } from 'lucide-react';

export function Projects() {
  const projects = [
    {
      title: 'Project Alpha',
      description: 'A cutting-edge web application for seamless project management, featuring real-time collaboration and intuitive UI.',
      image: placeholderImages.find(p => p.id === "project-alpha"),
      tags: ['Next.js', 'TypeScript', 'Tailwind CSS'],
      liveHref: '#',
      codeHref: '#',
    },
    {
      title: 'Service Beta',
      description: 'An e-commerce platform with a focus on user experience and performance, built with modern serverless architecture.',
      image: placeholderImages.find(p => p.id === "service-beta"),
      tags: ['React', 'Firebase', 'Stripe'],
      liveHref: '#',
      codeHref: '#',
    },
    {
      title: 'Platform Gamma',
      description: 'A data visualization dashboard that helps businesses make informed decisions by presenting complex data.',
      image: placeholderImages.find(p => p.id === "platform-gamma"),
      tags: ['SvelteKit', 'D3.js', 'PostgreSQL'],
      liveHref: '#',
      codeHref: '#',
    },
  ];

  return (
    <section id="projects" className="w-full bg-foreground/5 py-16 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-10">
            <div className="space-y-12">
                <div className="space-y-2 text-center">
                    <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                        My Work
                    </h2>
                    <p className="mx-auto max-w-[700px] text-foreground/70 md:text-xl/relaxed">
                        Here are some of the projects I'm proud to have worked on.
                    </p>
                </div>
                <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {projects.map((project) => (
                        <Card key={project.title} className="flex flex-col overflow-hidden border-foreground/10 bg-transparent shadow-lg transition-transform duration-300 hover:-translate-y-2">
                            <CardHeader className="p-0">
                                {project.image && (
                                    <Link href={project.liveHref} target="_blank" rel="noopener noreferrer">
                                        <Image
                                            src={project.image.imageUrl}
                                            alt={project.title}
                                            width={600}
                                            height={400}
                                            className="aspect-video w-full object-cover"
                                            data-ai-hint={project.image.imageHint}
                                        />
                                    </Link>
                                )}
                            </CardHeader>
                            <CardContent className="flex flex-1 flex-col p-6">
                                <CardTitle className="text-xl font-bold">{project.title}</CardTitle>
                                <CardDescription className="mt-2 flex-1 text-foreground/70">{project.description}</CardDescription>
                                <div className="mt-4 flex flex-wrap gap-2">
                                    {project.tags.map((tag) => (
                                        <Badge key={tag} variant="secondary" className="border-foreground/20 bg-foreground/10 text-foreground/80">{tag}</Badge>
                                    ))}
                                </div>
                            </CardContent>
                            <CardFooter className="p-6 pt-4">
                                <div className="flex w-full items-center justify-between gap-4">
                                    <Button asChild variant="default" className="font-semibold">
                                        <a href={project.liveHref} target="_blank" rel="noopener noreferrer">Live Demo <ArrowRight className="ml-2 h-4 w-4" /></a>
                                    </Button>
                                    <Button asChild variant="ghost" size="icon">
                                        <a href={project.codeHref} target="_blank" rel="noopener noreferrer">
                                            <Github className="h-5 w-5" />
                                            <span className="sr-only">View Code on GitHub</span>
                                        </a>
                                    </Button>
                                </div>
                            </CardFooter>
                        </Card>
                    ))}
                </div>
            </div>
        </div>
    </section>
  );
}
