import { useEffect, useState, useRef } from "react";
import { useSearchParams, Link, useNavigate, Navigate } from "react-router-dom";
import AdminNav from "./partials/AdminNav";
import styles from "./PortfolioPage.module.css";
import "./utils.css";

import Icon from '@mdi/react';
import { mdiGithub } from '@mdi/js';
import { mdiOpenInNew } from '@mdi/js';
import { mdiTrashCan } from '@mdi/js';
import { mdiSquareEditOutline } from '@mdi/js';



export default function AdminProjectsPage() {
  const [projects, setProjects] = useState([]);
  const [user, setUser] = useState(undefined);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const tagFilter = searchParams.get('tag');
  const [successMessage, setSuccessMessage] = useState({});
  const timeoutRef = useRef(null);

  useEffect(() => {
    fetch("http://localhost:8080/me", {
      credentials: "include"
    })
      .then(res => res.json())
      .then(data => {
        setUser(data.user); // null or user object
        setIsLoading(false);
      })
      .catch(() => {
      setUser(null);
      setIsLoading(false);
    });
  }, []);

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
        // console.error("Fetch error:", err);
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    getProjects();
  },[tagFilter]);

  const handleEdit = (pid) => {
    const proj = projects.find(item => item.id === pid);
    const url = `/admin/projects/${pid}/edit`
    navigate(url, { state: { proj } });
  };

  const handleDelete = async (pid) => {
    try{
      let url = `/api/projects/${pid}/delete`;
      const res = await fetch(url, {method: "DELETE"});

      if (!res.ok) {
        throw new Error(`Server error: ${res.status}`);
      }

      const data = await res.json();
      setSuccessMessage(data);
    } catch (err){
      setError(err);
    }
  }

  function showToast(){
    const statusMsg = document.querySelector("#status-message");
    console.log(statusMsg);
    statusMsg.classList.remove("hidden");

    // if(timeoutRef.current) clearTimeout(timeoutRef.current);
    // timeoutRef.current = setTimeout(()=>{
    //   statusMsg.classList.add("hidden");
    //   // navigate(`/admin/projects`, { replace: true });
    // },2000);
  }

  useEffect(() => {
    if(successMessage.message){
      console.log("use effect a rulat", successMessage);
      showToast();
    }
  }, [successMessage]);

  if(user === null) return <Navigate to='/' />;
  return (
    <div className={styles["main-container"]}>
      <AdminNav setUser={setUser}/>
      
      <div className={styles['page-inner']}>
        <Link to="/admin/projects/create">New project</Link>
        <div className={styles['grid-header']}>
          <h1>Projects</h1>
          <p id="status-message" className={`hidden ${successMessage.success ? `${styles.success}` : `${styles.failure}`}`}>{successMessage.message}</p>
        </div>
        <div className={styles["projects-grid"]}>
          {isLoading ? <p>Loading data...</p> : error ? <p>Error: {error}</p> : projects.map(p => {
            const projViewUrl = '/admin/projects/' + p.id;
            return <div className={styles['project-card']} key={p.id}>
              <Link to={projViewUrl} >
                <div className={styles['project-card-image-wrapper']} >
                <div className={styles['project-card-image']} style={{backgroundImage: `url(${p.imageUrl})`}}>
                </div>
                </div>
              </Link>
              <div className={styles["project-card-content"]}>
                <div className={styles['project-links']}>
                  <a href={p.githubUrl} target="_blank" rel="noopener noreferrer"><Icon path={mdiGithub} size={1} /></a>
                  <a href={p.liveUrl} target="_blank" rel="noopener noreferrer"><Icon path={mdiOpenInNew} size={1} /></a>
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