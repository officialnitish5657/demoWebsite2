'use client';

import { motion } from 'framer-motion';
import { Mail, MapPin, Phone, Send } from 'lucide-react';
import styles from './page.module.css';

export default function Contact() {
    const handleSubmit = (e) => {
        e.preventDefault();
        // Handle form submission logic here
        alert('Message sent! (Demo only)');
    };

    return (
        <div className="container section">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className={styles.header}
            >
                <h1 className={styles.title}>Get in Touch</h1>
                <p className={styles.subtitle}>
                    Have a project in mind or just want to say hi? I'd love to hear from you.
                </p>
            </motion.div>

            <div className={styles.content}>
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    viewport={{ once: true }}
                    className={styles.info}
                >
                    <div className={styles.infoItem}>
                        <div className={styles.iconWrapper}>
                            <Mail size={24} />
                        </div>
                        <div>
                            <h3 className={styles.infoTitle}>Email</h3>
                            <p className={styles.infoText}>hello@example.com</p>
                        </div>
                    </div>
                    <div className={styles.infoItem}>
                        <div className={styles.iconWrapper}>
                            <Phone size={24} />
                        </div>
                        <div>
                            <h3 className={styles.infoTitle}>Phone</h3>
                            <p className={styles.infoText}>+1 (555) 123-4567</p>
                        </div>
                    </div>
                    <div className={styles.infoItem}>
                        <div className={styles.iconWrapper}>
                            <MapPin size={24} />
                        </div>
                        <div>
                            <h3 className={styles.infoTitle}>Location</h3>
                            <p className={styles.infoText}>San Francisco, CA</p>
                        </div>
                    </div>
                </motion.div>

                <motion.form
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    viewport={{ once: true }}
                    className={styles.form}
                    onSubmit={handleSubmit}
                >
                    <div className={styles.formGroup}>
                        <label htmlFor="name" className={styles.label}>Name</label>
                        <input type="text" id="name" className={styles.input} placeholder="Your Name" required />
                    </div>
                    <div className={styles.formGroup}>
                        <label htmlFor="email" className={styles.label}>Email</label>
                        <input type="email" id="email" className={styles.input} placeholder="your@email.com" required />
                    </div>
                    <div className={styles.formGroup}>
                        <label htmlFor="message" className={styles.label}>Message</label>
                        <textarea id="message" className={styles.textarea} placeholder="Your message..." rows={5} required></textarea>
                    </div>
                    <button type="submit" className="btn btn-primary">
                        Send Message <Send size={18} style={{ marginLeft: '0.5rem' }} />
                    </button>
                </motion.form>
            </div>
        </div>
    );
}
