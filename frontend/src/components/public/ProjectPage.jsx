import { useState, useEffect } from "react";
import {Link, useParams} from "react-router-dom";
import Nav from "../partials/Nav";
import Footer from "../partials/Footer";
import styles from "./ProjectPage.module.css";
import {AppError} from "../../utils";
import './highlight.css';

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

        try {
          const data = await res.json();
          if (!res.ok) {
            // eroare din backend (e.g. a crapat db)
            throw new AppError(data.message, "backend");
          }
          // console.log("Fetched project:", data);
          setProject(data);
        } catch (err) {
          if(err.errorType === "backend"){
            // arunc eroarea la urmatorul catch
            throw err;
          }

          // eroare din frontend (e.g. nu poate accesa backend)
          // TODO: de dat in spate eroarea pt afisare in dashboard
          throw new AppError("Something went wrong. Please try again later.", "frontend");
        }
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
            <img src={project.imageUrl} className={styles['project-image']} alt={project.imageAlt} />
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
            {project.readme ? <div dangerouslySetInnerHTML={{__html: project.readme}}></div> : <><h2>{project.title} -- <a href={project.liveUrl} target="_blank">Live</a></h2>
            <section className={styles['readme-introduction-section']}>
              <p>This readme section is just a temporary placeholder. This means that either something went wrong with fetching the README or this project currently does not have one.</p>
              <img src={project.imageUrl} alt={project.imageAlt} />
            </section>
            <section className={styles['readme-tech-stack-section']}>
              <h3>Tech Stack</h3>
              <ul>
                <li>React</li>
                <li>Node + Express</li>
                <li>CSS Modules</li>
                <li>PostgreSQL</li>
              </ul>
            </section>
            <section className={styles['readme-run-locally-section']}>
              <h3>How to run locally</h3>
              <ol>
                <li>
                  Lorem ipsum, dolor sit amet consectetur adipisicing elit. Eum, doloribus? Reprehenderit, voluptates. Perspiciatis, voluptatibus. Totam, porro. Nemo eum ipsum iste.
                </li>
                <li>
                  Lorem ipsum, dolor sit amet consectetur adipisicing elit. Eum, doloribus? Reprehenderit, voluptates. Perspiciatis, voluptatibus. Totam, porro. Nemo eum ipsum iste.
                </li>
                <li>
                  Lorem ipsum, dolor sit amet consectetur adipisicing elit. Eum, doloribus? Reprehenderit, voluptates. Perspiciatis, voluptatibus. Totam, porro. Nemo eum ipsum iste.
                </li>
                <li>
                  Lorem ipsum, dolor sit amet consectetur adipisicing elit. Eum, doloribus? Reprehenderit, voluptates. Perspiciatis, voluptatibus. Totam, porro. Nemo eum ipsum iste.
                </li>
              </ol>
            </section></>}
          </div>
        </>
        }
      </div>
      <Footer />
    </div>
  );
}