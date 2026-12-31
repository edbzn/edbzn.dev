import React from 'react';
import { rhythm } from '../utils/typography';
import { GitHubRepoCard } from './github-repo';

/** Projects of the site config, each with its GitHub stats as `repo`. */
export const Projects = ({ ossProjects }) => (
  <ul
    className="projects-grid"
    style={{
      margin: '0 calc(-1 * var(--card-bleed))',
      padding: 0,
      listStyle: 'none',
      display: 'grid',
      gap: rhythm(0.5),
      fontFamily: 'var(--font-sans)',
    }}
  >
    {ossProjects.map((project) => (
      <li key={project.name}>
        <GitHubRepoCard
          repo={project.repo}
          name={project.name}
          description={project.description}
          url={project.url}
          img={project.img}
        />
      </li>
    ))}
  </ul>
);
