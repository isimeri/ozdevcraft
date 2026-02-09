import { Link } from 'react-router';
import styles from "./Nav.module.css";

function Nav() {
  return (
    <nav>
      <Link to="/" className={styles['nav-link']}>Home</Link>
      <div className={styles['link-list']}>
        <Link to="/projects" className={styles['nav-link']}>Projects</Link>
        <Link to="/about" className={styles['nav-link']}>About me</Link>
        <Link to="/contact" className={styles['nav-link']}>Contact</Link>
      </div>
    </nav>
  )
}

export default Nav;