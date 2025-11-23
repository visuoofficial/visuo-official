import React from 'react';
import { ExternalLink } from 'lucide-react';
import { PortfolioItem } from '../types';

const projects: PortfolioItem[] = [
  {
    id: '1',
    title: 'Nebula Finance',
    category: 'Fintech Web App',
    imageUrl: 'https://picsum.photos/800/600?random=1',
  },
  {
    id: '2',
    title: 'Aura Interiors',
    category: 'E-commerce',
    imageUrl: 'https://picsum.photos/800/800?random=2',
  },
  {
    id: '3',
    title: 'TechFlow SaaS',
    category: 'Landing Page',
    imageUrl: 'https://picsum.photos/800/500?random=3',
  },
  {
    id: '4',
    title: 'Urban Coffee',
    category: 'Brand Identity',
    imageUrl: 'https://picsum.photos/800/700?random=4',
  },
  {
    id: '5',
    title: 'Zenith Health',
    category: 'Corporate Website',
    imageUrl: 'https://picsum.photos/800/600?random=5',
  },
  {
    id: '6',
    title: 'Pixel Gallery',
    category: 'Portfolio',
    imageUrl: 'https://picsum.photos/800/800?random=6',
  },
];

export const Portfolio: React.FC = () => {
  return (
    <section id="portfolio" className="py-24 bg-slate-950">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="group relative overflow-hidden rounded-2xl cursor-pointer"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={project.imageUrl}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
              </div>
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
                <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <span className="text-visuo-400 text-sm font-bold uppercase tracking-wider mb-2 block">
                    {project.category}
                  </span>
                  <h3 className="text-2xl font-bold text-white mb-4">{project.title}</h3>
                  <button className="flex items-center gap-2 text-white/80 hover:text-white transition-colors text-sm font-medium">
                    View Project <ExternalLink className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};