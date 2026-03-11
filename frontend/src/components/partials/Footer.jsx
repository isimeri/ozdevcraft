import { Link } from 'react-router';
import styles from "./Footer.module.css";

export default function Footer() {

  return (
    <footer className={styles.footer}>
      <div className={styles['footer-inner']}>
        <div className={styles['footer-links']}>
          <Link to="/" className={styles['footer-link']}>Home</Link>
          <Link to="/projects" className={styles['footer-link']}>Projects</Link>
        </div>
        <p className={styles.social}>
          <a href="https://github.com/isimeri" target='_blank'>
            <svg
              viewBox="0 0 24 24"
              role="presentation"
              version="1.1"
              id="svg8814"
              xmlns="http://www.w3.org/2000/svg"
              xmlns:svg="http://www.w3.org/2000/svg">
              <defs
                id="defs8818" />
              <path
                d="M 6,0 V 2 H 4.0315692 L 4,4 2,4.0169384 V 7 H 0 v 10 h 2 v 3 h 2 v 2 h 2 v 2 H 9 V 21 H 8 6 V 19 H 5 v -2 h 2 v 2 H 9 V 16 H 6 V 14 H 4 V 8 H 6 V 4 h 3 v 2 h 6 V 4 h 3 v 4 h 2 v 6 h -2 v 2 h -3 v 8 h 3 v -2 h 2 v -2 h 2 v -3 h 2 V 7 H 22 V 4 H 20 V 2 H 18 V 0 Z"
                id="path8812" />
            </svg>
          </a>
          <a href="https://linkedin.com/in/oleg-zaluceanu-597bab204" target='_blank'>
          <svg
            viewBox="0 0 24 24"
            role="presentation"
            version="1.1"
            id="svg8814"
            xmlns="http://www.w3.org/2000/svg"
            xmlns:svg="http://www.w3.org/2000/svg">
            <defs
              id="defs8818" />
            <path
              d="m 15,11 v -1 h 4 v 1 h 1 v 5 1 3 1 1 h -3 v -9 h -2 v 1 h -1 v 8 H 10 V 10 h 4 v 1 M 4,9 V 6 h 4 v 3 z m 4,1 V 22 H 4 V 10 Z M 24.000011,0 H 0 v 24 h 24"
              id="path8812" />
          </svg>
          </a>
        </p>
        <p className={styles.copyright}>© 2026 Oleg Zaluceanu</p>
      </div>
    </footer>
  )
}