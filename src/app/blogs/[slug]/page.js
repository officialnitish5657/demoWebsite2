'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowLeft, Calendar, Clock, User } from 'lucide-react';
import styles from './page.module.css';
import { blogs } from '@/data/blogs';

export default function BlogDetail() {
    const { slug } = useParams();
    const blog = blogs.find((b) => b.slug === slug);

    if (!blog) {
        return (
            <div className="container section">
                <div className={styles.notFound}>
                    <h1>Article not found</h1>
                    <Link href="/blogs" className="btn btn-primary">
                        Back to Blogs
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="container section">
            <Link href="/blogs" className={styles.backLink}>
                <ArrowLeft size={20} /> Back to Blogs
            </Link>

            <motion.article
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className={styles.article}
            >
                <header className={styles.header}>
                    <div className={styles.meta}>
                        <span className={styles.category}>{blog.category}</span>
                        <div className={styles.metaItem}>
                            <Calendar size={16} /> {blog.date}
                        </div>
                        <div className={styles.metaItem}>
                            <Clock size={16} /> {blog.readTime}
                        </div>
                    </div>
                    <h1 className={styles.title}>{blog.title}</h1>
                    <div className={styles.author}>
                        <div className={styles.avatar}>
                            <User size={24} />
                        </div>
                        <div className={styles.authorInfo}>
                            <span className={styles.authorName}>Student Name</span>
                            <span className={styles.authorRole}>Author</span>
                        </div>
                    </div>
                </header>

                <div className={styles.content}>
                    {blog.content.split('\n').map((paragraph, index) => {
                        if (paragraph.trim().startsWith('##')) {
                            return <h2 key={index} className={styles.heading}>{paragraph.replace('##', '').trim()}</h2>;
                        }
                        if (paragraph.trim().startsWith('-')) {
                            return <li key={index} className={styles.listItem}>{paragraph.replace('-', '').trim()}</li>;
                        }
                        return <p key={index} className={styles.paragraph}>{paragraph}</p>;
                    })}
                </div>
            </motion.article>
        </div>
    );
}
