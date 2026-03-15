import { useEffect, useState, useRef } from "react";
import { useSearchParams, Link, useNavigate, Navigate } from "react-router-dom";
import { useAuth } from "../../AuthContext";
import AdminNav from "../partials/AdminNav";
import Sidebar from "../partials/Sidebar";
import styles from "../public/ProjectsPage.module.css";
import "../utils.css";
import {AppError, reportError} from "../../utils";

import Icon from '@mdi/react';
import { mdiTrashCan } from '@mdi/js';
import { mdiSquareEditOutline } from '@mdi/js';



export default function AdminProjectsPage() {
  const {userLoading} = useAuth();
  const [projects, setProjects] = useState([]);
  const [fetchError, setFetchError] = useState(null);
  const [deleteError, setDeleteError] = useState(null);
  const [projectsLoading, setProjectsLoading] = useState(true);

  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const tagFilter = searchParams.get('tag');
  const [successMessage, setSuccessMessage] = useState({});
  const timeoutRef = useRef(null);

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
    } catch (err) {
      // console.log("Fetch error:", err);
      if(err instanceof AppError){
        setFetchError(err.message);
      } else {
        reportError({
          type: "frontend_fetch_error",
          message: err.message,
          stack: err.stack,
          url: window.location.href,
          route: url
        });
        setFetchError("Something went wrong. Try again later");
      }
    } finally {
      setProjectsLoading(false);
    }
  };

  useEffect(() => {
    getProjects();
  },[tagFilter]);

  const handleEdit = (pid) => {
    const proj = projects.find(item => item.id === pid);
    const url = `/admin/projects/${pid}/edit`
    navigate(url, { state: { proj } });
  };

  const handleDelete = async (pid) => {
    try{
      const url = `/api/v1/projects/${pid}/delete`;
      
      const res = await fetch(url, {method: "DELETE"});
      const data = await res.json();

      if (!res.ok) {
        throw new AppError(data.message, "backend");
      }

      await getProjects();

      setSuccessMessage(data);
    } catch (err){
      if(err instanceof AppError){
        setDeleteError(err.message);
      } else {
        reportError({
          type: "frontend_fetch_error",
          message: err.message,
          stack: err.stack,
          url: window.location.href,
          route: url
        });
        setDeleteError("Something went wrong. Try again later");
      }
    }
  }

  const handleSidebarChange = (e) => {
    if(e.target.value !== "all"){
      searchParams.set("tag", e.target.value);
    } else {
      searchParams.delete('tag');
    }
    setSearchParams(searchParams);
  };

  function showToast(type){
    let toast;
    if(type === "success"){
      toast = document.querySelector("#status-message");
    } else if(type === "error"){
      toast = document.querySelector("#delete-error-message");
    }
    toast.classList.remove("hidden");

    if(timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(()=>{
      toast.classList.add("hidden");
      // navigate(`/admin/projects`, { replace: true });
    },2000);
  }

  useEffect(() => {
    if(successMessage.message){
      showToast("success");
    } else if(deleteError){
      showToast("error");
    }
  }, [successMessage,deleteError]);

  if(userLoading) return <p>Loading data...</p>

  return (
    <div className={styles["main-container"]}>
      <AdminNav />
      <Sidebar tagFilter={tagFilter} searchParams={searchParams} handleChange={handleSidebarChange} />
      <div className={styles['grid-wrapper']}>
        <div className={styles['grid-header']}>
          <div className={styles.hwrapper}>
            <h1 className={styles['page-title']} >My projects</h1>
            <Link to="/admin/projects/create" className={styles.btn}>New project</Link>
          </div>
          <p id="delete-error-message" className={`hidden ${styles.failure}`}>{deleteError}</p>
          <p id="status-message" className={`hidden ${successMessage.success ? `${styles.success}` : `${styles.failure}`}`}>{successMessage.message}</p>
        </div>
        <div className={styles["projects-grid"]}>
          {projectsLoading ? <p>Loading data...</p> : fetchError ? <p className={styles.error}>Error: {fetchError}</p> : projects.length === 0 ? <p className={styles['coming-soon']}>Nothing here yet. Coming soon.</p> : projects.map(p => {
            const projViewUrl = '/admin/projects/' + p.id;
            return <div className={styles['project-card']} key={p.id}>
              <Link to={projViewUrl} >
                <div className={styles['project-card-image-wrapper']} >
                  <img src={p.imageUrl} className={styles['project-card-image']} alt={p.imageAlt} />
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
                  <a href={p.liveUrl} target="_blank" rel="noopener noreferrer">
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
                <Link to={projViewUrl} >
                  <h2 className={styles["project-card-title"]}>{p.title}</h2>
                </Link>
                <div className={styles["project-card-tags"]}>
                  {p.tags.split(", ").map((tag,index) => {
                    const tagUrl = `/admin/projects?tag=${tag.toLowerCase()}`
                    return <Link to={tagUrl} key={index} className={styles['project-tag']}>{tag}</Link>
                  })}
                </div>
                <div className={styles['admin-links']}>
                  <button onClick={() => handleEdit(p.id)} className={styles.btn} ><Icon path={mdiSquareEditOutline} size={1} /></button>
                  <button onClick={() => handleDelete(p.id)} className={styles.btn}><Icon path={mdiTrashCan} size={1} /></button>
                </div>
              </div>
            </div>
          })}
        </div>
      </div>
    </div>
  );
}