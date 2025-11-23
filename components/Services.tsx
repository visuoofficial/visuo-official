import React from 'react';
import { Palette, Code, Smartphone, Globe, Rocket, LineChart } from 'lucide-react';
import { ServiceItem } from '../types';

const services: ServiceItem[] = [
  {
    id: '1',
    title: 'UI/UX Design',
    description: 'Stunning interfaces designed with user experience at the core. We create designs that engage and convert.',
    icon: Palette,
  },
  {
    id: '2',
    title: 'Web Development',
    description: 'Robust, scalable, and high-performance code using modern frameworks like React and Next.js.',
    icon: Code,
  },
  {
    id: '3',
    title: 'Mobile Optimization',
    description: 'Seamless experiences across all devices. Mobile-first approach ensures you reach customers everywhere.',
    icon: Smartphone,
  },
  {
    id: '4',
    title: 'Brand Identity',
    description: 'From logos to design systems, we build cohesive digital brands that leave a lasting impression.',
    icon: Globe,
  },
  {
    id: '5',
    title: 'Performance',
    description: 'Lightning-fast load times and optimized assets to improve SEO rankings and user retention.',
    icon: Rocket,
  },
  {
    id: '6',
    title: 'SEO Strategy',
    description: 'Technical SEO and content strategy to help your business rank higher on search engines.',
    icon: LineChart,
  },
];

export const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 bg-slate-900/50 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
            Our <span className="text-visuo-500">Expertise</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            We combine design aesthetics with technical excellence to deliver complete digital solutions for your business.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <div
              key={service.id}
              className="group p-8 bg-slate-950 border border-slate-800 hover:border-visuo-500/50 rounded-2xl transition-all duration-300 hover:shadow-2xl hover:shadow-visuo-900/20 hover:-translate-y-1"
            >
              <div className="w-14 h-14 bg-slate-900 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 border border-slate-800 group-hover:border-visuo-500/30">
                <service.icon className="w-7 h-7 text-visuo-400" />
              </div>
              <h3 className="text-xl font-bold mb-3 text-white group-hover:text-visuo-400 transition-colors">
                {service.title}
              </h3>
              <p className="text-slate-400 leading-relaxed text-sm">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};