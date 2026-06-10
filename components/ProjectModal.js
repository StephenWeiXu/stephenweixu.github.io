'use client';

import styles from '../styles/home.module.scss';

export default function ProjectModal({ project, onClose }) {
  if (!project) return null;

  return (
    <div className={styles.modal} onClick={onClose}>
      <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
        <div>
          <img src={project.image} alt={project.title} className={styles.modalImage} />
        </div>
        <div className={styles.modalDesc}>
          <button className={styles.closeButton} onClick={onClose}>&times;</button>
          <h3>{project.title}</h3>
          <div className={styles.labels}>
            {project.labels.map((label) => (
              <span key={label} className={styles.label}>{label}</span>
            ))}
          </div>
          <p dangerouslySetInnerHTML={{ __html: project.description }} />
        </div>
      </div>
    </div>
  );
}
