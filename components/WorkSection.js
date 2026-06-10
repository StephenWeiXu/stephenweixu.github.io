'use client';

import { useState } from 'react';
import { PROJECTS } from '../lib/projects';
import ProjectModal from './ProjectModal';
import styles from '../styles/home.module.scss';

export default function WorkSection() {
  const [selected, setSelected] = useState(null);

  return (
    <section className={`${styles.section} ${styles.workSection}`}>
      <h2>Past Work</h2>
      <div className={styles.projectGrid}>
        {PROJECTS.map((project) => (
          <div
            key={project.name}
            className={styles.projectCard}
            onClick={() => setSelected(project)}
          >
            <div
              className={styles.projectImage}
              style={{ backgroundImage: `url("${project.image}")` }}
            />
            <div className={styles.projectBody}>
              <h3 className={styles.projectTitle}>{project.title}</h3>
              <div className={styles.labels}>
                {project.labels.map((label) => (
                  <span key={label} className={styles.label}>{label}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
      {selected && (
        <ProjectModal project={selected} onClose={() => setSelected(null)} />
      )}
    </section>
  );
}
