import { Link } from 'react-router';
import styles from "./Footer.module.css";

export default function Footer() {

  return (
    <footer className={styles.footer}>
      <div className={styles['footer-inner']}>
        <p className={styles.copyright}>© 2026 Oleg Zaluceanu</p>
        <div className={styles['footer-links']}>
          <Link to="/" className={styles['footer-link']}>Home</Link>
          <Link to="/projects" className={styles['footer-link']}>Projects</Link>
        </div>
      </div>
    </footer>
  )
}