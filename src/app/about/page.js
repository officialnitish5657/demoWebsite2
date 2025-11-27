'use client';

import { motion } from 'framer-motion';
import styles from './page.module.css';

const skills = [
    'JavaScript (ES6+)', 'React', 'Next.js', 'Node.js',
    'TypeScript', 'HTML5 & CSS3', 'Git', 'SQL', 'Framer Motion'
];

const education = [
    {
        degree: 'Bachelor of Science in Computer Science',
        school: 'University Name',
        year: '2021 - 2025',
        description: 'Focused on software engineering and web development. GPA: 3.8/4.0'
    },
    {
        degree: 'Full Stack Web Development Bootcamp',
        school: 'Tech Academy',
        year: '2020',
        description: 'Intensive 12-week program covering MERN stack.'
    }
];

export default function About() {
    return (
        <div className="container section">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className={styles.header}
            >
                <h1 className={styles.title}>About Me</h1>
                <p className={styles.subtitle}>
                    A dedicated developer with a passion for building beautiful and functional web applications.
                </p>
            </motion.div>

            <div className={styles.content}>
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    viewport={{ once: true }}
                    className={styles.bio}
                >
                    <h2 className={styles.sectionTitle}>My Journey</h2>
                    <p className={styles.text}>
                        I started my coding journey 4 years ago and have been in love with it ever since.
                        I enjoy solving complex problems and turning ideas into reality through code.
                        My focus is on creating accessible, performant, and visually appealing user experiences.
                    </p>
                    <p className={styles.text}>
                        When I'm not coding, you can find me exploring new technologies, contributing to open source,
                        or enjoying a good cup of coffee.
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    viewport={{ once: true }}
                    className={styles.skills}
                >
                    <h2 className={styles.sectionTitle}>Skills</h2>
                    <div className={styles.skillList}>
                        {skills.map((skill, index) => (
                            <span key={index} className={styles.skillTag}>
                                {skill}
                            </span>
                        ))}
                    </div>
                </motion.div>
            </div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                viewport={{ once: true }}
                className={styles.education}
            >
                <h2 className={styles.sectionTitle}>Education</h2>
                <div className={styles.timeline}>
                    {education.map((item, index) => (
                        <div key={index} className={styles.timelineItem}>
                            <div className={styles.timelineYear}>{item.year}</div>
                            <div className={styles.timelineContent}>
                                <h3 className={styles.degree}>{item.degree}</h3>
                                <h4 className={styles.school}>{item.school}</h4>
                                <p className={styles.description}>{item.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </motion.div>
        </div>
    );
}
