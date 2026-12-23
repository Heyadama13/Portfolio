import React from 'react';
import Pane from './Pane';
import SectionHeading from './SectionHeading';

const SKILLS = [
  'JavaScript', 'React', 'Node.js', 'Python', 'HTML/CSS', 'Tailwind CSS',
  'MongoDB', 'Git', 'WordPress', 'Data Analysis'
];

const About = () => (
  <section id="about" className="py-20">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <SectionHeading command="cat about.md" title="About Me" subtitle="Get to know me better" />
      <div className="grid gap-10 md:grid-cols-2 md:gap-8">
        <Pane title="about.md" className="px-5 py-8 md:px-8">
          <h3 className="mb-4 font-display text-xl font-semibold text-accent">I'm a Full Stack Developer</h3>
          <p>
            With over 2 years of experience in web development. I specialize in creating robust and scalable applications. I'm passionate about clean code, user experience, and staying up-to-date with the latest technologies. When I'm not coding, you can find me exploring new technologies, contributing to open-source projects, or enjoying outdoor activities.
          </p>
        </Pane>
        <Pane title="skills.log" className="px-5 py-8 md:px-8">
          <h3 className="mb-4 font-display text-xl font-semibold text-accent">Skills & Technologies</h3>
          <ul className="grid gap-x-6 gap-y-2 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2">
            {SKILLS.map((skill) => (
              <li key={skill}>
                <span aria-hidden="true" className="text-dim">[<span className="text-accent"> ok </span>] </span>
                {skill}
              </li>
            ))}
          </ul>
        </Pane>
      </div>
    </div>
  </section>
);

export default About;
