import { useEffect, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import Nav from "../partials/Nav";
import Footer from "../partials/Footer";
import Sidebar from "../partials/Sidebar";
import ProjectCard from "../partials/ProjectCard";
import styles from "./ProjectsPage.module.css";
import {AppError, reportError} from "../../utils";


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
        let url = "/api/v1/projects?"
        if(tagFilter) url += `&tag=${tagFilter}`;

        const res = await fetch(url);
        const data = await res.json();
        if (!res.ok) {
          // eroare din backend (e.g. a crapat db)
          throw new AppError(data.message, "backend");
        }
        setProjects(data);
        // console.log("Fetched projects:", data);
        
      } catch (err) {
        if(err instanceof AppError){
          setError(err.message);
        } else {
          reportError({
            type: "frontend_fetch_error",
            message: err.message,
            stack: err.stack,
            url: window.location.href,
            route: url
          });
          setError("Something went wrong. Try again later");
        }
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
          {projectsLoading ? <p>Loading data...</p> : error ? <p className={styles.error}>Error: {error}</p> : projects.length === 0 ? <p className={styles['coming-soon']}>Nothing here yet. Coming soon.</p> : projects.map(p => <ProjectCard key={p.id} p={p} />)}
        </div>
      </div>
      <Footer />
    </div>
  );
}