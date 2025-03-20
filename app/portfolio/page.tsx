'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const projects = [
  {
    id: 1,
    title: "Современная квартира",
    category: "residential",
    description: "Минималистичный дизайн с акцентом на функциональность",
    images: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200",
      "https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?q=80&w=1200",
      "https://images.unsplash.com/photo-1600566752355-35792bedcfea?q=80&w=1200"
    ]
  },
  {
    id: 2,
    title: "Ресторан 'Атмосфера'",
    category: "commercial",
    description: "Уютный интерьер с элементами эко-стиля",
    images: [
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=1200",
      "https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?q=80&w=1200",
      "https://images.unsplash.com/photo-1600566752355-35792bedcfea?q=80&w=1200"
    ]
  },
  {
    id: 3,
    title: "Загородный дом",
    category: "residential",
    description: "Классический стиль с современными элементами",
    images: [
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=1200",
      "https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?q=80&w=1200",
      "https://images.unsplash.com/photo-1600566752355-35792bedcfea?q=80&w=1200"
    ]
  }
];

export default function PortfolioPage() {
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);

  return (
    <div className="min-h-screen pt-24 pb-12 px-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">Наши проекты</h1>
        
        <Tabs defaultValue="all" className="mb-8">
          <TabsList>
            <TabsTrigger value="all">Все проекты</TabsTrigger>
            <TabsTrigger value="residential">Жилые помещения</TabsTrigger>
            <TabsTrigger value="commercial">Коммерческие помещения</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <div
                key={project.id}
                className="group cursor-pointer"
                onClick={() => setSelectedProject(project)}
              >
                <div className="relative h-80 mb-4 overflow-hidden rounded-lg">
                  <Image
                    src={project.images[0]}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                </div>
                <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                <p className="text-gray-600">{project.description}</p>
              </div>
            ))}
          </TabsContent>

          <TabsContent value="residential" className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.filter(p => p.category === 'residential').map((project) => (
              <div
                key={project.id}
                className="group cursor-pointer"
                onClick={() => setSelectedProject(project)}
              >
                <div className="relative h-80 mb-4 overflow-hidden rounded-lg">
                  <Image
                    src={project.images[0]}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                </div>
                <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                <p className="text-gray-600">{project.description}</p>
              </div>
            ))}
          </TabsContent>

          <TabsContent value="commercial" className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.filter(p => p.category === 'commercial').map((project) => (
              <div
                key={project.id}
                className="group cursor-pointer"
                onClick={() => setSelectedProject(project)}
              >
                <div className="relative h-80 mb-4 overflow-hidden rounded-lg">
                  <Image
                    src={project.images[0]}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                </div>
                <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                <p className="text-gray-600">{project.description}</p>
              </div>
            ))}
          </TabsContent>
        </Tabs>

        <Dialog open={!!selectedProject} onOpenChange={() => setSelectedProject(null)}>
          <DialogContent className="max-w-4xl">
            {selectedProject && (
              <div>
                <h2 className="text-2xl font-bold mb-4">{selectedProject.title}</h2>
                <div className="grid grid-cols-2 gap-4">
                  {selectedProject.images.map((image, index) => (
                    <div key={index} className="relative h-60 rounded-lg overflow-hidden">
                      <Image
                        src={image}
                        alt={`${selectedProject.title} ${index + 1}`}
                        fill
                        className="object-cover"
                      />
                    </div>
                  ))}
                </div>
                <p className="mt-4 text-gray-600">{selectedProject.description}</p>
                <Button className="mt-4" onClick={() => setSelectedProject(null)}>
                  Закрыть
                </Button>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}