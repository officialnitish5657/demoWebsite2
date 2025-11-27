'use client';
'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Calendar, Clock, ArrowRight } from 'lucide-react';
import styles from './page.module.css';

import { blogs } from '@/data/blogs';

export default function Blogs() {
    return (
        <div className="container section">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className={styles.header}
            >
                <h1 className={styles.title}>Blog</h1>
                <p className={styles.subtitle}>
                    Thoughts, tutorials, and insights about web development and design.
                </p>
            </motion.div>

            <div className={styles.grid}>
                {blogs.map((blog, index) => (
                    <motion.article
                        key={blog.id}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        viewport={{ once: true }}
                        className={styles.card}
                    >
                        <div className={styles.cardContent}>
                            <div className={styles.meta}>
                                <span className={styles.category}>{blog.category}</span>
                                <div className={styles.dateInfo}>
                                    <Calendar size={14} />
                                    <span>{blog.date}</span>
                                </div>
                                <div className={styles.readTime}>
                                    <Clock size={14} />
                                    <span>{blog.readTime}</span>
                                </div>
                            </div>
                            <h2 className={styles.blogTitle}>
                                <Link href={`/blogs/${blog.slug}`} className={styles.titleLink}>
                                    {blog.title}
                                </Link>
                            </h2>
                            <p className={styles.excerpt}>{blog.excerpt}</p>
                            <Link href={`/blogs/${blog.slug}`} className={styles.readMore}>
                                Read Article <ArrowRight size={16} />
                            </Link>
                        </div>
                    </motion.article>
                ))}
            </div>
        </div>
    );
}
