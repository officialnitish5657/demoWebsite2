'use client';

import { motion } from 'framer-motion';
import styles from './page.module.css';
import ProjectCard from '@/components/ProjectCard';

import { projects } from '@/data/projects';

export default function Projects() {
    return (
        <div className="container section">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className={styles.header}
            >
                <h1 className={styles.title}>My Projects</h1>
                <p className={styles.subtitle}>
                    A collection of projects I've worked on. From web applications to small experiments.
                </p>
            </motion.div>

            <div className={styles.grid}>
                {projects.map((project, index) => (
                    <ProjectCard key={project.id} project={project} index={index} />
                ))}
            </div>
        </div>
    );
}
