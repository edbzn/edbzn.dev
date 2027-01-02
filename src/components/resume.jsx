import React from 'react';
import * as css from './resume.module.css';

export const Resume = ({ experiences }) => {
  const isCurrent = (period) => {
    return period && period.toLowerCase().includes('today');
  };

  return (
    <section>
      {experiences.map((experience, index) => (
        <div
          key={index}
          className={`${css.container} ${isCurrent(experience.period) ? css.current : ''}`}
        >
          {experience.url ? (
            <a
              href={experience.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`${css.content} ${css.blockLink}`}
            >
              <p className={css.period}>{experience.period}</p>
              <span className={css.marker} aria-hidden="true" />
              <div className={css.companyHeader}>
                {experience.logo && (
                  <img
                    src={experience.logo}
                    alt={`${experience.company} logo`}
                    className={`${css.logo} ${experience.logoFills ? css.logoFills : ''}`}
                  />
                )}
                <h3>{experience.company}</h3>
              </div>
              <p className={css.position}>{experience.position}</p>
            </a>
          ) : (
            <div className={css.content}>
              <p className={css.period}>{experience.period}</p>
              <span className={css.marker} aria-hidden="true" />
              <div className={css.companyHeader}>
                {experience.logo && (
                  <img
                    src={experience.logo}
                    alt={`${experience.company} logo`}
                    className={`${css.logo} ${experience.logoFills ? css.logoFills : ''}`}
                  />
                )}
                <h3>{experience.company}</h3>
              </div>
              <p className={css.position}>{experience.position}</p>
            </div>
          )}
        </div>
      ))}
    </section>
  );
};
