import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { projects } from '../../data/projects';
import { useLanguage } from '../../lib/LanguageContext';
import styles from '../../styles/Panels.module.css';

export function ProjectsTab() {
  const { t } = useLanguage();

  return (
    <article
      id="panel-projects"
      role="tabpanel"
      aria-labelledby="tab-projects"
      className={styles.article}
    >
      <header>
        <h2 className={styles.articleTitle}>{t.projectsTitle}</h2>
        <p className={styles.subtitle}>{t.projectsSubtitle}</p>
      </header>

      <div className={styles.projectsGrid}>
        {projects.map((project) => (
          <a
            key={project.id}
            href={project.href}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.projectCard}
          >
            <div className={styles.projectIconBox}>
              <Image
                src={project.iconUrl}
                alt={project.title}
                width={72}
                height={72}
                className={styles.projectImg}
              />
            </div>

            <div className={styles.projectBody}>
              <div className={styles.projectHeader}>
                <h3 className={styles.projectTitle}>{project.title}</h3>
                <ArrowUpRight
                  size={18}
                  className={styles.projectExternalIcon}
                  aria-hidden="true"
                />
              </div>

              <div className={styles.projectMeta}>
                <span className={styles.projectBadge}>{t[project.roleKey]}</span>
                <span className={styles.projectCategory}>{project.category}</span>
              </div>

              <p className={styles.projectDesc}>{t[project.descriptionKey]}</p>

              <span className={styles.projectLinkText}>
                {t.visitProject}
                <ArrowUpRight size={14} aria-hidden="true" />
              </span>
            </div>
          </a>
        ))}
      </div>
    </article>
  );
}
