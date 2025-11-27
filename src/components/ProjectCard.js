'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import styles from './ProjectCard.module.css';

export default function ProjectCard({ project, index }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true }}
            className={styles.card}
        >
            <div className={styles.imageContainer}>
                {/* Placeholder for project image */}
                <div className={styles.placeholderImage} />
            </div>
            <div className={styles.content}>
                <div className={styles.header}>
                    <h3 className={styles.title}>{project.title}</h3>
                    <Link href={`/projects/${project.id}`} className={styles.link} aria-label="View Project">
                        <ArrowUpRight size={20} />
                    </Link>
                </div>
                <p className={styles.description}>{project.description}</p>
                <div className={styles.tags}>
                    {project.tags.map((tag) => (
                        <span key={tag} className={styles.tag}>
                            {tag}
                        </span>
                    ))}
                </div>
            </div>
        </motion.div>
    );
}
