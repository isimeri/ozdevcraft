import { useEffect, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import Nav from "./partials/Nav";
import styles from "./PortfolioPage.module.css";

import Icon from '@mdi/react';
import { mdiGithub } from '@mdi/js';
import { mdiOpenInNew } from '@mdi/js';


export default function PortfolioPage() {
  const [projects, setProjects] = useState([]);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const [searchParams, setSearchParams] = useSearchParams();
  const tagFilter = searchParams.get('tag')

  useEffect(() => {
    const getProjects = async () => {
      try {
        let url = "/api/projects?"
        if(tagFilter) url += `&tag=${tagFilter}`;

        const res = await fetch(url);

        if (!res.ok) {
          throw new Error(`Server error: ${res.status}`);
        }

        const data = await res.json();
        console.log("Fetched projects:", data);
        setProjects(data);
      } catch (err) {
        console.error("Fetch error:", err);
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    getProjects();
  },[tagFilter]);

  useEffect(() => {

  },[projects]);



  return (
    <div className={styles["main-container"]}>
      <Nav />
      portfolio page
      <div className={styles["projects-grid"]}>
          {projects.map(p => {
            const url = '/projects/' + p.id;
            return <div className={styles['project-card']} key={p.id}>
              <Link to={url} >
                <div className={styles['project-card-image']} style={{backgroundImage: `url(${p.imageUrl})`}}>
                </div>
              </Link>
              <div className={styles["project-card-content"]}>
                <Link to={url} >
                  <h2 className={styles["project-card-title"]}>{p.title}</h2>
                </Link>
                <div className={styles["project-card-tags"]}>
                  {p.tags.split(", ").map((tag,index) => {
                    const tagUrl = `/projects?tag=${tag.toLowerCase()}`
                    return <Link to={tagUrl} key={index} className={styles['project-tag']}>{tag}</Link>
                  })}
                </div>
                <div className={styles.hwrapper}>
                  <a href={p.githubUrl} target="_blank" rel="noopener noreferrer"><Icon path={mdiGithub} size={1} /></a>
                  <a href={p.liveUrl} target="_blank" rel="noopener noreferrer"><Icon path={mdiOpenInNew} size={1} /></a>
                </div>
              </div>
            </div>
          })}
        </div>
    </div>
  );
}