'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowLeft, ExternalLink, Github } from 'lucide-react';
import styles from './page.module.css';
import { projects } from '@/data/projects';

export default function ProjectDetail() {
    const { id } = useParams();
    const project = projects.find((p) => p.id === id);

    if (!project) {
        return (
            <div className="container section">
                <div className={styles.notFound}>
                    <h1>Project not found</h1>
                    <Link href="/projects" className="btn btn-primary">
                        Back to Projects
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="container section">
            <Link href="/projects" className={styles.backLink}>
                <ArrowLeft size={20} /> Back to Projects
            </Link>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className={styles.header}
            >
                <h1 className={styles.title}>{project.title}</h1>
                <div className={styles.tags}>
                    {project.tags.map((tag) => (
                        <span key={tag} className={styles.tag}>
                            {tag}
                        </span>
                    ))}
                </div>
            </motion.div>

            <div className={styles.content}>
                <div className={styles.main}>
                    <div className={styles.imagePlaceholder}>
                        {/* Placeholder for project image */}
                        <div className={styles.placeholderOverlay}>
                            <span>Project Image</span>
                        </div>
                    </div>

                    <div className={styles.description}>
                        <h2 className={styles.sectionTitle}>Overview</h2>
                        <div className={styles.richText}>
                            {project.fullDescription.split('\n').map((paragraph, index) => (
                                <p key={index}>{paragraph}</p>
                            ))}
                        </div>
                    </div>
                </div>

                <div className={styles.sidebar}>
                    <div className={styles.card}>
                        <h3 className={styles.cardTitle}>Project Info</h3>
                        <div className={styles.links}>
                            <a href={project.link} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                                Live Demo <ExternalLink size={18} style={{ marginLeft: '0.5rem' }} />
                            </a>
                            <a href="#" className="btn btn-outline">
                                View Code <Github size={18} style={{ marginLeft: '0.5rem' }} />
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
