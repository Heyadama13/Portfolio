import React from 'react';
import { useTheme } from '../context/ThemeContext';

const Portfolio = () => {
  const { colors } = useTheme();
  const projects = [
    {
      title: 'Fordesh Africa',
      description: 'A website for a clean-energy social enterprise bringing pellet-based cooking stoves to households across Nigeria.',
      technologies: ['React', 'Responsive Design'],
      icon: '🌱',
      image: '/fordesh_africa.webp',
      link: 'https://fordeshafrica.com/'
    },
    {
      title: 'E-Commerce Platform',
      description: 'A full-stack e-commerce solution with React, Node.js, and MongoDB.',
      technologies: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      icon: '🛒',
      image: '/eccomerce.webp',
      link: 'https://noir-ecommerce-site.netlify.app/'
    },
    {
      title: 'MathHub - AI Math Calculator',
      description: 'An intelligent math assistant powered by AI that solves equations, simplifies expressions, derives, and integrates with step-by-step solutions.',
      technologies: ['React', 'AI/ML', 'Tailwind CSS'],
      icon: '🧮',
      image: '/mathbub.png',
      link: 'https://mathhubassistant.netlify.app/'
    },
    {
      title: 'Weather Dashboard',
      description: 'A responsive weather dashboard using external APIs.',
      technologies: ['JavaScript', 'OpenWeather API', 'Chart.js'],
      icon: '🌤️',
      image: '/weather_dashboard.webp',
      link: 'https://adama-weather-app.netlify.app/'
    },
    {
      title: 'Blog Platform',
      description: 'A modern blog platform with CMS capabilities.',
      technologies: ['Next.js', 'Prisma', 'PostgreSQL'],
      icon: '📝',
      image: '/blog.webp'
    },
    {
      title: 'Hospital Management System',
      description: 'A comprehensive hospital management system for managing patients, staff, and appointments.',
      technologies: ['React', 'Node.js', 'MongoDB'],
      icon: '🏥',
      image: '/hospital.webp',
      link: 'https://hospitalmanagamentsystem.netlify.app/'
    },
    {
      title: 'Chat Application',
      description: 'Real-time chat application with multiple rooms.',
      technologies: ['Socket.io', 'Express', 'React'],
      icon: '💬',
      image: '/chat.webp'
    }
  ];

  return (
    <section 
      id="portfolio" 
      className="py-20 transition-colors duration-300"
      style={{ backgroundColor: colors.bgSecondary, color: colors.text }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4" style={{ color: colors.accent }}>Portfolio</h2>
          <p className="text-lg" style={{ color: colors.textSecondary }}>Some of my recent work</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div 
              key={index} 
              className="rounded-lg overflow-hidden hover:scale-105 transition duration-300 shadow-md"
              style={{ backgroundColor: colors.bg, border: `1px solid ${colors.border}` }}
            >
              <div 
                className="h-48 flex items-center justify-center overflow-hidden"
                style={{ backgroundColor: colors.bgSecondary }}
              >
                {project.image ? (
                  <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
                ) : (
                  <span className="text-6xl">{project.icon}</span>
                )}
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2" style={{ color: colors.accentDark }}>{project.title}</h3>
                <p className="mb-4" style={{ color: colors.textMuted }}>{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech, techIndex) => (
                    <span 
                      key={techIndex} 
                      className="text-xs px-2 py-1 rounded"
                      style={{ backgroundColor: colors.accent, color: colors.bg }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                {project.link && (
                  <a 
                    href={project.link} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="font-medium hover:opacity-80 transition"
                    style={{ color: colors.accent }}
                  >
                    View Project →
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
