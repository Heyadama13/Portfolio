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
    title: 'Hospital Management System',
    description: 'A comprehensive hospital management system for managing patients, staff, and appointments.',
    technologies: ['React', 'Node.js', 'MongoDB'],
    image: '/hospital.webp',
    link: 'https://hospitalmanagamentsystem.netlify.app/'
  }
];

const Portfolio = () => (
  <section id="portfolio" className="py-20">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <SectionHeading command="ls projects/" title="Portfolio" subtitle="Some of my recent work" />
      {/* Flex rather than grid, so that a last row that isn't full is centred. */}
      <div className="flex flex-wrap justify-center gap-8">
        {PROJECTS.map((project) => (
          <article
            key={project.title}
            className="flex w-full flex-col border border-line transition-colors hover:border-accent md:w-[calc((100%-2rem)/2)] lg:w-[calc((100%-4rem)/3)]"
          >
            <img
              src={project.image}
              alt=""
              className="h-52 w-full border-b border-line object-cover"
            />
            <div className="flex flex-1 flex-col p-6">
              <h3 className="mb-2 font-display text-lg font-semibold text-accent">{project.title}</h3>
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
                  className="mt-auto inline-flex items-center gap-1.5 self-start pt-5 text-accent underline underline-offset-4 hover:text-accent-strong"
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
