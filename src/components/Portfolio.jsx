import React from 'react';
import { FiArrowUpRight } from 'react-icons/fi';
import SectionHeading from './SectionHeading';

const PROJECTS = [
  {
    title: 'Fordesh Africa',
    description: 'A website for a clean-energy social enterprise bringing pellet-based cooking stoves to households across Nigeria.',
    technologies: ['React', 'Responsive Design'],
    image: '/fordesh_africa.webp',
    link: 'https://fordeshafrica.com/'
  },
  {
    title: 'E-Commerce Platform',
    description: 'A full-stack e-commerce solution with React, Node.js, and MongoDB.',
    technologies: ['React', 'Node.js', 'MongoDB', 'Stripe'],
    image: '/eccomerce.webp',
    link: 'https://noir-ecommerce-site.netlify.app/'
  },
  {
    title: 'MathHub - AI Math Calculator',
    description: 'An intelligent math assistant powered by AI that solves equations, simplifies expressions, derives, and integrates with step-by-step solutions.',
    technologies: ['React', 'AI/ML', 'Tailwind CSS'],
    image: '/mathbub.png',
    link: 'https://mathhubassistant.netlify.app/'
  },
  {
    title: 'Weather Dashboard',
    description: 'A responsive weather dashboard using external APIs.',
    technologies: ['JavaScript', 'OpenWeather API', 'Chart.js'],
    image: '/weather_dashboard.webp',
    link: 'https://adama-weather-app.netlify.app/'
  },
  {
    title: 'Blog Platform',
    description: 'A modern blog platform with CMS capabilities.',
    technologies: ['Next.js', 'Prisma', 'PostgreSQL'],
    image: '/blog.webp'
  },
  {
    title: 'Hospital Management System',
    description: 'A comprehensive hospital management system for managing patients, staff, and appointments.',
    technologies: ['React', 'Node.js', 'MongoDB'],
    image: '/hospital.webp',
    link: 'https://hospitalmanagamentsystem.netlify.app/'
  },
  {
    title: 'Chat Application',
    description: 'Real-time chat application with multiple rooms.',
    technologies: ['Socket.io', 'Express', 'React'],
    image: '/chat.webp'
  }
];

const Portfolio = () => (
  <section id="portfolio" className="py-20">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <SectionHeading command="ls projects/" title="Portfolio" subtitle="Some of my recent work" />
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {PROJECTS.map((project, index) => (
          // The first project fills a whole row, with its picture beside the text on wide screens.
          <article
            key={project.title}
            className={`flex flex-col border border-line transition-colors hover:border-accent ${
              index === 0 ? 'md:col-span-2 lg:col-span-3 lg:flex-row' : ''
            }`}
          >
            <img
              src={project.image}
              alt=""
              className={`w-full border-b border-line object-cover ${
                index === 0 ? 'h-52 md:h-80 lg:h-auto lg:max-h-96 lg:w-1/2 lg:border-r lg:border-b-0' : 'h-52'
              }`}
            />
            <div className={`flex flex-1 flex-col p-6 ${index === 0 ? 'lg:justify-center lg:p-10' : ''}`}>
              <h3 className={`mb-2 font-display font-semibold text-accent ${index === 0 ? 'text-xl md:text-3xl' : 'text-lg'}`}>
                {project.title}
              </h3>
              <p className="mb-4">{project.description}</p>
              <ul className="flex flex-wrap gap-x-3 text-dim">
                {project.technologies.map((tech) => (
                  <li key={tech}>[{tech}]</li>
                ))}
              </ul>
              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View Project: ${project.title}`}
                  className={`inline-flex items-center gap-1.5 self-start pt-5 text-accent underline underline-offset-4 hover:text-accent-strong ${
                    index === 0 ? '' : 'mt-auto'
                  }`}
                >
                  View Project
                  <FiArrowUpRight aria-hidden="true" />
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default Portfolio;
