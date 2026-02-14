import {Link} from "react-router-dom";
import Nav from "../partials/Nav";
import styles from "./HomePage.module.css";


export default function HomePage() {

  return (
    <div className={styles["main-container"]}>
      <Nav />
      <section className={styles['hero-section']}>
        <h1 className={styles['page-title']}>Frontend and Backend Developer</h1>
      </section>
      <section className={styles['recent-projects-section']}>
        recent proj
      </section>
      <section className={styles['contact-section']}>
        contact me
      </section>
    </div>
  );
}