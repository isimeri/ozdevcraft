import { useState, useEffect } from "react";
import {Link, useParams} from "react-router-dom";
import AdminNav from "./partials/AdminNav";
import styles from "./AdminProjectPage.module.css";
import './utils.css';

import Icon from '@mdi/react';
import { mdiGithub } from '@mdi/js';
import { mdiOpenInNew } from '@mdi/js';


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
      <AdminNav />
      {isLoading ? <p>Loading data...</p> : error ? <p>Error: {error}</p> :
        <div className={styles["project-page-inner"]}>
          <div className={styles.hwrapper}>
            <h1>{project.title}</h1>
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
                <span className={styles['faded-text']}>Github link:</span> <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">{project.githubUrl}</a>
              </div>
              <div>
                <span className={styles['faded-text']}>Live link:</span> <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">{project.liveUrl}</a>
              </div>
            </div>
          </div>
        </div>
      }
    </div>
  );
}