import { Link } from 'react-router';
import styles from "./Nav.module.css";
import { ThemeSelect } from './ThemeSelect';

function Nav() {

  return (
    <nav className={styles.nav}>
      
      <div className={styles['nav-inner']}>
        <Link to="/" className={styles['nav-link']}>Home</Link>
        <Link to="/projects" className={styles['nav-link']}>Projects</Link>
        <ThemeSelect />
      </div>
    </nav>
  )
}

export default Nav;