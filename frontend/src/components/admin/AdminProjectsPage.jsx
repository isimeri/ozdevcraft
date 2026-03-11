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
                        d="m 7.0294954,2.077978 v 2.132851 l -2.7463092,-1e-7 0.00312,2.4095511 -2.3241884,-3e-7 V 17.689608 h 2.3241884 v 2.156933 h 2.7431892 v 1.616278 L 9.4979261,21.462261 9.5,18.739367 l -1.9716688,-0.02167 -1.6136991,-0.02564 0.01105,-1.320569 -0.8555243,0.0018 5e-7,-1.364252 2.3917263,0.009 0.009,1.318393 L 9.5,17.328262 V 15.270984 H 7.029495 V 13.65254 L 5.3385257,13.63541 5.3518387,8.7993922 7.029495,8.7972061 V 5.293527 H 9.5 V 6.62038 h 5.001407 V 5.2935275 l 2.445446,0.00989 v 3.4142786 l 1.579337,0.012337 -0.0027,4.9091249 -1.57667,-0.0065 v 1.638322 h -2.445446 c 0,0 -0.0014,2.05902 -0.0014,2.98902 V 21 l -3.22e-4,0.462819 2.447175,1e-6 c -6e-6,-0.604767 -10e-7,-1.093217 0,-1.616278 h 2.610734 v -2.156933 h 2.331262 V 6.620381 H 19.557587 V 4.210829 H 16.946853 V 2.098098 Z"
                        id="path8812" />
                    </svg>
                  </a>
                  <a href={p.liveUrl} target="_blank" rel="noopener noreferrer">
                    <svg
                      width="4.4187689mm"
                      height="5.1453671mm"
                      viewBox="0 0 4.418769 5.1453672"
                      version="1.1"
                      id="svg5"
                      xmlns="http://www.w3.org/2000/svg"
                      xmlns:svg="http://www.w3.org/2000/svg">
                      <g
                        id="layer1"
                        style={{display:"inline"}}
                        transform="matrix(0.44390688,0,0,0.44390688,-76.889383,-91.546061)">
                        <g
                          id="g8438"
                          transform="matrix(0.06377988,0,0,0.06377988,171.48265,203.92669)">
                          <path
                            d="m 94.572047,73.144633 -67.34706,0.05124 0.0786,127.353017 H 156.7591 l 3.34256,0.006 v -75.32506 h -18.91519 v 92.45705 H 44.884015 V 56.617636 h 49.886098 z"
                            id="path42" />
                          <path
                            d="m 164.93897,72.834516 -36.83959,-0.145916 -0.1043,34.64555 -35.030874,0.0276 -0.02696,17.52236 17.519824,-0.0517 0.0545,-34.365628 35.67157,0.06542 -0.22967,-36.000721 -44.14876,-0.117878 -0.1657,-18.197857 h 81.39337 v 82.515004 l -18.09335,-0.1318 V 72.834526"
                            id="path2484" />
                        </g>
                      </g>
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