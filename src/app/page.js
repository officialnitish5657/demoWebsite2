'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import styles from './page.module.css';
import ProjectCard from '@/components/ProjectCard';
import ImageScroll from '@/components/ImageScroll';

import { projects } from '@/data/projects';

const featuredProjects = projects.slice(0, 3);

export default function Home() {
  return (
    <div className={styles.container}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className={styles.heroContent}
          >
            <h1 className={styles.title}>
              Building digital <br />
              <span className={styles.gradientText}>experiences</span> that matter.
            </h1>
            <p className={styles.subtitle}>
              I'm a passionate developer creating modern, responsive, and user-friendly web applications.
            </p>
            <div className={styles.cta}>
              <Link href="/projects" className="btn btn-primary">
                View Work
              </Link>
              <Link href="/contact" className="btn btn-outline">
                Contact Me
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Auto-scrolling Images */}
      <ImageScroll />

      {/* Featured Projects */}
      <section className="section">
        <div className="container">
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Featured Projects</h2>
            <Link href="/projects" className={styles.viewAll}>
              View All <ArrowRight size={16} />
            </Link>
          </div>
          <div className={styles.grid}>
            {featuredProjects.map((project, index) => (
              <ProjectCard key={index} project={project} index={index} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
