import { useState, useEffect } from "react";
import {Link, useParams} from "react-router-dom";
import Nav from "../partials/Nav";
import Footer from "../partials/Footer";
import styles from "./ProjectPage.module.css";

export default function ProjectPage() {
  const [project, setProject] = useState({});
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const { id } = useParams();

  // fetcheaza projectu
  useEffect(() => {
    const getProject = async () => {
      try {
        const res = await fetch(`/api/projects/${id}`);

        if (!res.ok) {
          throw new Error(`Server error: ${res.status}`);
        }

        const data = await res.json();
        setProject(data);
        // console.log("Fetched project:", data);
      } catch (err) {
        // console.error("Fetch error:", err);
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    getProject();
  },[]);

  return (
    <div className={styles["main-container"]}>
      <div className={styles['section-background']}></div>
      <Nav />
      <div className={styles["page-inner"]}>
        {isLoading ? <p>Loading data...</p> : error ? <p className={styles.error}>Error: {error}</p> :
        <>
          <div className={styles.hwrapper}>
            <h1 className={styles['page-title']}>{project.title}</h1>
          </div>
          <div className={styles['project-card']}>
            <img src={project.imageUrl} className={styles['project-image']} alt="" />
            <div className={styles['project-content']}>
              <div className={styles['project-description']}>{project.description}</div>
              <div>
                <span className={styles['faded-text']}>Title:</span> {project.title}
              </div>
              <div>
                <span className={styles['faded-text']}>Tags: </span>
                <div className={styles['bubble-container']}>
                  { project?.tags?.length > 0 &&
                    project.tags.split(", ").map((tag,index) => {
                      const tagUrl = `/projects?tag=${tag.toLowerCase()}`
                      return <Link to={tagUrl} key={index} className={styles['project-tag']}>{tag}</Link>
                    })
                  }
                </div>
              </div>
              <div>
                <span className={styles['faded-text']}>Github link:</span> <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className={styles['project-link']}>{project.githubUrl}</a>
              </div>
              <div>
                <span className={styles['faded-text']}>Live link:</span> <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className={styles['project-link']}>{project.liveUrl}</a>
              </div>
            </div>
          </div>
          <div className={styles['readme-container']}>
            <h2 className={styles['readme-title']}>{project.title} -- <a href={project.liveUrl} target="_blank">Live</a></h2>
            <section className={styles['readme-introduction-section']}>
              <p className={styles['readme-description']}>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsum, quibusdam repellat error voluptate reprehenderit dolor vel at in voluptatibus expedita praesentium harum, voluptatum eligendi est quo deleniti! Et fugiat cum, dolores quam soluta quas quo eligendi sed voluptate architecto magni harum eius vel illum deleniti amet vero in animi odit!</p>
              <img src={project.imageUrl} className={styles['readme-img']} alt="" />
            </section>
            <section className={styles['readme-tech-stack-section']}>
              <h3>Tech Stack</h3>
              <ul className={styles['readme-tech-list']}>
                <li className={styles['readme-tech-item']}>React</li>
                <li className={styles['readme-tech-item']}>Node + Express</li>
                <li className={styles['readme-tech-item']}>CSS Modules</li>
                <li className={styles['readme-tech-item']}>PostgreSQL</li>
              </ul>
            </section>
            <section className={styles['readme-run-locally-section']}>
              <h3>How to run locally</h3>
              <ol className={styles['readme-run-locally-steps']}>
                <li className={styles['readme-run-locally-step']}>
                  Lorem ipsum, dolor sit amet consectetur adipisicing elit. Eum, doloribus? Reprehenderit, voluptates. Perspiciatis, voluptatibus. Totam, porro. Nemo eum ipsum iste.
                </li>
                <li className={styles['readme-run-locally-step']}>
                  Lorem ipsum, dolor sit amet consectetur adipisicing elit. Eum, doloribus? Reprehenderit, voluptates. Perspiciatis, voluptatibus. Totam, porro. Nemo eum ipsum iste.
                </li>
                <li className={styles['readme-run-locally-step']}>
                  Lorem ipsum, dolor sit amet consectetur adipisicing elit. Eum, doloribus? Reprehenderit, voluptates. Perspiciatis, voluptatibus. Totam, porro. Nemo eum ipsum iste.
                </li>
                <li className={styles['readme-run-locally-step']}>
                  Lorem ipsum, dolor sit amet consectetur adipisicing elit. Eum, doloribus? Reprehenderit, voluptates. Perspiciatis, voluptatibus. Totam, porro. Nemo eum ipsum iste.
                </li>
              </ol>
            </section>
          </div>
        </>
        }
      </div>
      <Footer />
    </div>
  );
}

// ---- ce face proiectu
// ---- tech stack
// ---- instructiuni pt rulare locala
// ---- screenshoate
// ---- live demo link