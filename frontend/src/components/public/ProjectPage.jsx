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
        console.log("Fetched project:", data);
      } catch (err) {
        console.error("Fetch error:", err);
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    getProject();
  },[]);

  return (
    <div className={styles["main-container"]}>
      <Nav />
      {isLoading ? <p>Loading data...</p> : error ? <p>Error: {error}</p> :
        <div className={styles["page-inner"]}>
          <div className={styles.hwrapper}>
            <h1 className={styles['page-title']}>{project.title}</h1>
          </div>
          <div className={styles['project-card']}>
            <div className={styles['project-image']} style={{backgroundImage: `url(${project.imageUrl})`}}></div>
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
        </div>
      }
      <Footer />
    </div>
  );
}