import { useEffect, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import Nav from "../partials/Nav";
import Footer from "../partials/Footer";
import Sidebar from "../partials/Sidebar";
import styles from "./ProjectsPage.module.css";
import {AppError} from "../../utils";


export default function PortfolioPage() {
  const [projects, setProjects] = useState([]);
  const [error, setError] = useState(null);
  const [projectsLoading, setProjectsLoading] = useState(true);

  // const [filterBy, setFilterBy] = useState("all");
  const [searchParams, setSearchParams] = useSearchParams();
  const tagFilter = searchParams.get('tag');


  useEffect(() => {
    const getProjects = async () => {
      try {
        let url = "/api/projects?"
        if(tagFilter) url += `&tag=${tagFilter}`;

        const res = await fetch(url);
        try {
          const data = await res.json();
          if (!res.ok) {
            // eroare din backend (e.g. a crapat db)
            throw new AppError(data.message, "backend");
          }
          setProjects(data);
        } catch (err) {
          if(err.errorType === "backend"){
            // arunc eroarea la urmatorul catch
            throw err;
          }

          // eroare din frontend (e.g. nu poate accesa backend)
          // TODO: de dat in spate eroarea pt afisare in dashboard
          throw new AppError("Something went wrong. Please try again later.", "frontend");
        }

        // console.log("Fetched projects:", data);
        // setFilterBy(tagFilter);
        
      } catch (err) {
        // console.log(err);
        setError(err.message);
      } finally {
        setProjectsLoading(false);
      }
    };

    getProjects();
  },[tagFilter]);

  const handleChange = (e) => {
    if(e.target.value !== "all"){
      searchParams.set("tag", e.target.value);
    } else {
      searchParams.delete('tag');
    }
    setSearchParams(searchParams);
  };


  return (
    <div className={styles["main-container"]}>
      <div className={styles['section-background']}></div>
      <Nav />
      <Sidebar tagFilter={tagFilter} searchParams={searchParams} handleChange={handleChange} />
      <div className={styles["grid-wrapper"]}>
        <h1 className={styles['page-title']}>My projects</h1>
        <p className={styles['page-description']}>Some of the things I've worked on</p>
        <div className={styles["projects-grid"]}>
          {projectsLoading ? <p>Loading data...</p> : error ? <p className={styles.error}>Error: {error}</p> : projects.map(p => {
            const url = '/projects/' + p.id;
            return <div className={styles['project-card']} key={p.id}>
              <Link to={url} >
                <div className={styles['project-card-image-wrapper']}>
                  <img src={p.imageUrl} className={styles['project-card-image']} loading="lazy" alt={p.imageAlt} />
                </div>
              </Link>
              <div className={styles["project-card-content"]}>
                <div className={styles['project-links']}>
                  <a href={p.githubUrl} target="_blank" rel="noopener noreferrer">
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
                  <a href={p.liveUrl}  target="_blank" rel="noopener noreferrer">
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
                        d="m 17,4 h 4 V 21 H 7.4e-4 L 0,6 H 12 V 0 H 24 V 12 H 18 V 24 H 3 V 3 h 17 v 4 h -6 v 6 H 8 v 3 h 3 v -6 h 6 z"
                        id="path8812"
                        style={{fillRule:"evenodd"}} />
                    </svg>
                </a>
                </div>
                <Link to={url} >
                  <h2 className={styles["project-card-title"]}>{p.title}</h2>
                </Link>
                <div className={styles["project-card-tags"]}>
                  {p.tags.split(", ").map((tag,index) => {
                    const tagUrl = `/projects?tag=${tag.toLowerCase()}`
                    return <Link to={tagUrl} key={index} className={styles['project-tag']}>{tag}</Link>
                  })}
                </div>
              </div>
            </div>
          })}
        </div>
      </div>
      <Footer />
    </div>
  );
}