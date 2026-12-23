import React from 'react';
import { FiGlobe, FiPenTool, FiServer, FiShare2, FiTool } from 'react-icons/fi';
import { FaWordpressSimple } from 'react-icons/fa';
import Pane from './Pane';
import SectionHeading from './SectionHeading';

const SERVICES = [
  {
    title: 'Web Development',
    description: 'Building responsive and modern websites using the latest technologies like React, Next.js, and Tailwind CSS.',
    Icon: FiGlobe
  },
  {
    title: 'Backend Development',
    description: 'Creating robust server-side applications with Node.js, Express, and databases like MongoDB and PostgreSQL.',
    Icon: FiServer
  },
  {
    title: 'WordPress Development',
    description: 'Building and customizing WordPress websites, themes, and plugins for your business needs.',
    Icon: FaWordpressSimple
  },
  {
    title: 'UI/UX Design',
    description: 'Creating intuitive and beautiful user interfaces with a focus on user experience and accessibility.',
    Icon: FiPenTool
  },
  {
    title: 'Social Media Management',
    description: 'Managing and growing your social media presence with engaging content and strategic planning.',
    Icon: FiShare2
  },
  {
    title: 'Maintenance',
    description: 'Ongoing support and maintenance for existing applications to keep them running smoothly.',
    Icon: FiTool
  }
];

const Services = () => (
  <section id="services" className="py-20">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <SectionHeading command="ls services/" title="Services" subtitle="What I can do for you" />
      <Pane title="services/">
        {/* The 1px gaps show the line colour behind them, which draws the grid. */}
        <ul className="grid gap-px bg-line md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <li key={service.title} className="bg-bg px-5 py-8 transition-colors hover:bg-raised md:px-8">
              <service.Icon aria-hidden="true" className="mb-4 h-7 w-7 text-accent" />
              <h3 className="mb-2 font-display text-lg font-semibold text-accent">{service.title}</h3>
              <p>{service.description}</p>
            </li>
          ))}
        </ul>
      </Pane>
    </div>
  </section>
);

export default Services;
