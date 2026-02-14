import { useState, useEffect, useRef } from "react";
import {Link, useParams, Navigate, useNavigate} from "react-router-dom";
import AdminNav from "../partials/AdminNav";
import styles from "../public/ProjectPage.module.css";
import '../utils.css';

import Icon from '@mdi/react';
import { mdiTrashCan } from '@mdi/js';
import { mdiSquareEditOutline } from '@mdi/js';


export default function ProjectPage() {
  const [user, setUser] = useState(undefined);
  const [project, setProject] = useState({});
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [successMessage, setSuccessMessage] = useState({});
  const [deleteClicked, setDeleteClicked] = useState(false);
  const navigate = useNavigate();

  const { id } = useParams();

  // see if it is teh admin 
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
      
  function showToast(){
    const statusMsg = document.querySelector("#status-message");
    statusMsg.classList.remove("hidden");
  }

  const handleEdit = () => {
    if(!deleteClicked){
      const url = `/admin/projects/${id}/edit`
      navigate(url, { state: { project } });
    }
  };

  const handleDelete = async (e) => {
    e.target.disabled = true;
    setDeleteClicked(true);

    const url = `/api/projects/${id}/delete`;
    const res = await fetch(url, {
      method: "delete"
    });

    const data = await res.json();
    setSuccessMessage(data);

    setTimeout(() => {
      navigate(`/admin/projects`);
    }, 1000);
  }

  // ruleaza showToast dupa ce se schimba successMessage
  useEffect(() => {
    if(successMessage.message){
      showToast();
    }
  }, [successMessage]);

  // dezactiveaza butoanele de edit si delete dupa ce a fost apasat delete
  useEffect(() => {
    if(deleteClicked){
      document.querySelector("#edit-btn").disabled = true;
      document.querySelector("#delete-btn").disabled = true;
    }
  },[deleteClicked])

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

  if(user === null) return <Navigate to='/' />;
  return (
    <div className={styles["main-container"]}>
      <AdminNav />
      {isLoading ? <p>Loading data...</p> : error ? <p>Error: {error}</p> :
        <div className={styles["project-page-inner"]}>
          <div className={styles.hwrapper}>
            <h1>{project.title}</h1>
            <p id="status-message" className={`hidden ${successMessage.success ? `${styles.success}` : `${styles.failure}`}`}>
              {successMessage.message}
            </p>
          </div>
          <div className={styles['project-card']}>
            <div className={styles['project-image']} style={{backgroundImage: `url(${project.imageUrl})`}}></div>
            <div className={styles['project-content']}>
              <div className={styles['project-description']}>{project.description}</div>
              <div><span className={styles['faded-text']}>Title:</span> {project.title}</div>
              <div>
                <span className={styles['faded-text']}>Tags: </span>
                <div className={styles['bubble-container']}>
                  { project?.tags?.length > 0 &&
                    project.tags.split(", ").map((tag,index) => {
                      const tagUrl = `/admin/projects?tag=${tag.toLowerCase()}`
                      return <Link to={tagUrl} key={index} className={styles['project-tag']}>{tag}</Link>
                    })
                  }
                </div>
              </div>
              <div>
                <span className={styles['faded-text']}>Github link:</span> <a href={project.githubUrl} target="_blank" className={styles['project-link']} rel="noopener noreferrer">{project.githubUrl}</a>
              </div>
              <div>
                <span className={styles['faded-text']}>Live link:</span> <a href={project.liveUrl} target="_blank" className={styles['project-link']} rel="noopener noreferrer">{project.liveUrl}</a>  
              </div>


              <div className={`${styles['admin-links']} ${styles['mt-auto']}`}>
                <button onClick={e => handleEdit(e)} className={styles["btn"]} id="edit-btn" ><Icon path={mdiSquareEditOutline} size={1} /></button>
                <button onClick={(e) => handleDelete(e, project.id)} className={styles["btn"]} id="delete-btn"><Icon path={mdiTrashCan} size={1} /></button>
              </div>

            </div>
          </div>
        </div>
      }
    </div>
  );
}