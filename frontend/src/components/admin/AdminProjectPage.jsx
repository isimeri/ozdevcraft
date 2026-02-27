import { useState, useEffect, useRef } from "react";
import {Link, useParams, Navigate, useNavigate} from "react-router-dom";
import { useAuth } from "../../AuthContext";
import AdminNav from "../partials/AdminNav";
import Footer from "../partials/Footer";
import styles from "../public/ProjectPage.module.css";
import '../utils.css';

import Icon from '@mdi/react';
import { mdiTrashCan } from '@mdi/js';
import { mdiSquareEditOutline } from '@mdi/js';


export default function ProjectPage() {
  const {user, setUser, userLoading} = useAuth();
  const [project, setProject] = useState({});
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [successMessage, setSuccessMessage] = useState({});
  const [deleteClicked, setDeleteClicked] = useState(false);
  const navigate = useNavigate();

  const { id } = useParams();

      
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
        // console.log("Fetched project:", data);
      } catch (err) {
        // console.error("Fetch error:", err);
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    getProject();
  },[]);

  if(userLoading) return <p>Loading data...</p>
  if(user === null) return <Navigate to='/' />;

  return (
    <div className={styles["main-container"]}>
      <AdminNav />
      {isLoading ? <p>Loading data...</p> : error ? <p>Error: {error}</p> :
        <div className={styles["page-inner"]}>
          <div className={styles.hwrapper}>
            <h1 className={styles['page-title']}>{project.title}</h1>
            <p id="status-message" className={`hidden ${successMessage.success ? `${styles.success}` : `${styles.failure}`}`}>
              {successMessage.message}
            </p>
          </div>
          <div className={styles['project-card']}>
            <img src={project.imageUrl} className={styles['project-image']} alt="" />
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
            <h2 className={styles['readme-title']}>{project.title} -- <a href={project.liveUrl} target="_blank">Live</a></h2>
            <section className={styles['readme-introduction-section']}>
              <p className={styles['readme-description']}>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsum, quibusdam repellat error voluptate reprehenderit dolor vel at in voluptatibus expedita praesentium harum, voluptatum eligendi est quo deleniti! Et fugiat cum, dolores quam soluta quas quo eligendi sed voluptate architecto magni harum eius vel illum deleniti amet vero in animi odit!</p>
              <img src={project.imageUrl} className={styles['readme-img']} alt="" />
            </section>
            <section className={styles['readme-tech-stack-section']}>
              <h3>Tech Stack</h3>
              <ul className={styles['readme-tech-list']}>
                <li className={styles['readme-tech-item']}>React</li>
                <li className={styles['readme-tech-item']}>Node + Express</li>
                <li className={styles['readme-tech-item']}>CSS Modules</li>
                <li className={styles['readme-tech-item']}>PostgreSQL</li>
              </ul>
            </section>
            <section className={styles['readme-run-locally-section']}>
              <h3>How to run locally</h3>
              <ol className={styles['readme-run-locally-steps']}>
                <li className={styles['readme-run-locally-step']}>
                  Lorem ipsum, dolor sit amet consectetur adipisicing elit. Eum, doloribus? Reprehenderit, voluptates. Perspiciatis, voluptatibus. Totam, porro. Nemo eum ipsum iste.
                </li>
                <li className={styles['readme-run-locally-step']}>
                  Lorem ipsum, dolor sit amet consectetur adipisicing elit. Eum, doloribus? Reprehenderit, voluptates. Perspiciatis, voluptatibus. Totam, porro. Nemo eum ipsum iste.
                </li>
                <li className={styles['readme-run-locally-step']}>
                  Lorem ipsum, dolor sit amet consectetur adipisicing elit. Eum, doloribus? Reprehenderit, voluptates. Perspiciatis, voluptatibus. Totam, porro. Nemo eum ipsum iste.
                </li>
                <li className={styles['readme-run-locally-step']}>
                  Lorem ipsum, dolor sit amet consectetur adipisicing elit. Eum, doloribus? Reprehenderit, voluptates. Perspiciatis, voluptatibus. Totam, porro. Nemo eum ipsum iste.
                </li>
              </ol>
            </section>
          </div>
        </div>
      }
      <Footer />
    </div>
  );
}