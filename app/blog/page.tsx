'use client';

import Image from 'next/image';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const posts = [
  {
    id: 1,
    title: "Тренды в дизайне интерьера 2025",
    description: "Обзор самых актуальных тенденций в оформлении жилых и коммерческих помещений",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1200",
    date: "15 марта 2025",
    author: "Анна Петрова"
  },
  {
    id: 2,
    title: "Как выбрать цветовую палитру для вашего дома",
    description: "Практическое руководство по созданию гармоничной цветовой схемы",
    image: "https://images.unsplash.com/photo-1600607687644-c7171b42498f?q=80&w=1200",
    date: "10 марта 2025",
    author: "Михаил Соколов"
  },
  {
    id: 3,
    title: "Эко-дизайн: создаем устойчивый интерьер",
    description: "Как сделать ваш дом экологичным без ущерба для стиля",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1200",
    date: "5 марта 2025",
    author: "Елена Иванова"
  }
];

export default function BlogPage() {
  return (
    <div className="min-h-screen pt-24 pb-12 px-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">Блог о дизайне интерьера</h1>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post) => (
            <Card key={post.id} className="overflow-hidden">
              <div className="relative h-48">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover"
                />
              </div>
              <CardHeader>
                <div className="text-sm text-gray-500 mb-2">
                  {post.date} • {post.author}
                </div>
                <CardTitle>{post.title}</CardTitle>
                <CardDescription>{post.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <button className="text-primary hover:underline">
                  Читать далее →
                </button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}