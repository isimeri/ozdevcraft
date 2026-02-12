import { Link, useNavigate } from 'react-router';
import styles from "./Nav.module.css";

function Nav({setUser}) {
  const navigate = useNavigate();

  const handleLogout = async (e) => {
    e.preventDefault()
    await fetch("http://localhost:8080/admin/logout", {
      method: "POST",
      credentials: "include"
    });
    setUser(null);
    navigate("/login");
  }

  return (
    <nav>
      <div className={styles['nav-inner']}>
        <Link to="/admin/home" className={styles['nav-link']}>Home</Link>
        <Link to="/admin/projects" className={styles['nav-link']}>Projects</Link>
        <form method="post" onSubmit={e => {handleLogout(e)}}>
          <input type="submit" value="Log out" className={styles['link']}/>
        </form>
      </div>
    </nav>
  )
}

export default Nav;