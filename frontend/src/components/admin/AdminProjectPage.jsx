import { useState, useEffect, useRef } from "react";
import {Link, useParams, Navigate, useNavigate} from "react-router-dom";
import { useAuth } from "../../AuthContext";
import AdminNav from "../partials/AdminNav";
import Footer from "../partials/Footer";
import styles from "../public/ProjectPage.module.css";
import '../utils.css';
import {AppError, reportError} from "../../utils";
import '../public/highlight.css';

import Icon from '@mdi/react';
import { mdiTrashCan } from '@mdi/js';
import { mdiSquareEditOutline } from '@mdi/js';


export default function ProjectPage() {
  const {userLoading} = useAuth();
  const [project, setProject] = useState({});
  const [fetchError, setFetchError] = useState(null);
  const [deleteError, setDeleteError] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [successMessage, setSuccessMessage] = useState({});
  const [deleteClicked, setDeleteClicked] = useState(false);
  const navigate = useNavigate();

  const { id } = useParams();

      
  function showToast(type){
    let toast;
    if(type === "success"){
      toast = document.querySelector("#status-message");
    } else if(type === "error"){
      toast = document.querySelector("#delete-error-message");
    }
    toast.classList.remove("hidden");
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

    const url = `/api/v1/projects/${id}/delete`;

    try{
      const res = await fetch(url, {method: "DELETE"});
      const data = await res.json();

      if (!res.ok) {
        throw new AppError(data.message, "backend");
      }

      setSuccessMessage(data);

      setTimeout(() => {
        navigate(`/admin/projects`);
      }, 1000);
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
        setDeleteError("Something went wrong. Try again later.")
      }
    }
  }

  // ruleaza showToast dupa ce se schimba successMessage
  useEffect(() => {
    if(successMessage.message){
      showToast("success");
    } else if(deleteError){
      showToast("error");
    }
  }, [successMessage, deleteError]);

  // dezactiveaza butoanele de edit si delete dupa ce a fost apasat delete
  useEffect(() => {
    if(deleteClicked){
      document.querySelector("#edit-btn").disabled = true;
      document.querySelector("#delete-btn").disabled = true;
    }
  },[deleteClicked]);


  // fetcheaza projectu
  useEffect(() => {
    const getProject = async () => {
      try {
        const url = `/api/v1/projects/${id}`;
        const res = await fetch(url);

        const data = await res.json();
        if (!res.ok) {
          // eroare din backend (e.g. a crapat db)
          throw new AppError(data.message, "backend");
        }
        // console.log("Fetched project:", data);
        setProject(data);
      } catch (err) {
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
          setFetchError("Something went wrong. Try again later.");
        }
      } finally {
        setIsLoading(false);
      }
    };

    getProject();
  },[]);

  if(userLoading) return <p>Loading data...</p>

  return (
    <div className={styles["main-container"]}>
      <AdminNav />
      
        <div className={styles["page-inner"]}>
          {isLoading ? <p>Loading data...</p> : fetchError ? <p className={styles.error}>Error: {fetchError}</p> : <>
            <div className={styles.hwrapper}>
              <h1 className={styles['page-title']}>{project.title}</h1>
              <p id="delete-error-message" className={`hidden ${styles.failure}`}>{deleteError}</p>
              <p id="status-message" className={`hidden ${successMessage.success ? `${styles.success}` : `${styles.failure}`}`}>
                {successMessage.message}
              </p>
            </div>
            <div className={styles['project-card']}>
              <img src={project.imageUrl} className={styles['project-image']} alt={project.imageAlt} />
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
            <div className={styles['readme-container']}>
              {project.readme ? <div dangerouslySetInnerHTML={{__html: project.readme}}></div> : <><h2 className={styles['readme-title']}>{project.title} -- <a href={project.liveUrl} target="_blank">Live</a></h2>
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
              </section>
              </>}
            </div>
          </>}
        </div>
      <Footer />
    </div>
  );
}