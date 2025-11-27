'use client';

import { motion } from 'framer-motion';
import styles from './ImageScroll.module.css';

const images = [
    '/images/placeholder-1.jpg',
    '/images/placeholder-2.jpg',
    '/images/placeholder-3.jpg',
    '/images/placeholder-4.jpg',
    '/images/placeholder-5.jpg',
    '/images/placeholder-6.jpg',
];

export default function ImageScroll() {
    return (
        <div className={styles.scrollContainer}>
            <motion.div
                className={styles.scrollTrack}
                animate={{
                    x: [0, -1920],
                }}
                transition={{
                    x: {
                        repeat: Infinity,
                        repeatType: "loop",
                        duration: 20,
                        ease: "linear",
                    },
                }}
            >
                {/* Render images twice for seamless loop */}
                {[...images, ...images].map((src, index) => (
                    <div key={index} className={styles.imageWrapper}>
                        <div className={styles.imagePlaceholder}>
                            {/* User: Replace with <Image src={src} alt="..." /> */}
                            <span className={styles.placeholderText}>Image {(index % images.length) + 1}</span>
                        </div>
                    </div>
                ))}
            </motion.div>
        </div>
    );
}
