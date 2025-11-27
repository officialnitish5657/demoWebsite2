import styles from './Footer.module.css';
import { Github, Linkedin, Twitter, Mail } from 'lucide-react';

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className="container">
                <div className={styles.content}>
                    <div className={styles.info}>
                        <h3 className={styles.logo}>Portfolio.</h3>
                        <p className={styles.copyright}>
                            &copy; {new Date().getFullYear()} Student Name. All rights reserved.
                        </p>
                    </div>
                    <div className={styles.socials}>
                        <a href="#" aria-label="Github" className={styles.socialLink}>
                            <Github size={20} />
                        </a>
                        <a href="#" aria-label="LinkedIn" className={styles.socialLink}>
                            <Linkedin size={20} />
                        </a>
                        <a href="#" aria-label="Twitter" className={styles.socialLink}>
                            <Twitter size={20} />
                        </a>
                        <a href="mailto:hello@example.com" aria-label="Email" className={styles.socialLink}>
                            <Mail size={20} />
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
