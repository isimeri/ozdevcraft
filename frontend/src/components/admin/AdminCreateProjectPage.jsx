import { useEffect, useState, useRef } from "react";
import { useParams, useLocation, Link, useNavigate, Navigate } from "react-router";
import AdminNav from "../partials/AdminNav";
import ImageUploader from "../partials/ImageUploader";
import styles from "./AdminCreateProjectPage.module.css";
import "../utils.css";
import { useAuth } from "../../AuthContext";
import { AppError, reportError } from "../../utils";

export default function AdminCreateProjectPage() {
  const {userLoading} = useAuth();

  const [title, setTitle] = useState("");
  const [tags, setTags] = useState("");
  const [description, setDescription] = useState("");
  const [githubUrl, setGithubUrl] = useState("");
  const [liveUrl, setLiveUrl] = useState("");
  const [selectedImage, setSelectedImage] = useState("");
  const [imageAlt, setImageAlt] = useState("");

  const location = useLocation();
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [projectFromState, setProjectFromState] = useState(location.state?.project);
  const [project, setProject] = useState({
    title: "",
    tags: "",
    description: "",
    githubUrl: "",
    liveUrl: "",
    imageUrl: "",
    imageAlt: ""
  });
  const [successMessage, setSuccessMessage] = useState({});
  const navigate = useNavigate();
  const {id} = useParams(); //undefined if location is /games/create
  const isEditMode = Boolean(id) //false if id === undefined
  const [validationErrors, setValidationErrors] = useState([]);

  const timeoutRef = useRef(null);
    
  function showToast(){
    const statusMsg = document.querySelector("#status-message");
    statusMsg.classList.remove("hidden");

    if(timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(()=>{
      statusMsg.classList.add("hidden");
      navigate(`/admin/projects`, { replace: true });
    },2000);
  }

  // get project info, be it from the project page or from the db
  useEffect(() => {
    const getProject = async () => {
      // if coming from project page, get the project that's been already fetched there
      if(projectFromState){
        setProject(projectFromState);
        // console.log("project from state");
        // console.log(projectFromState);


      // if somehow the user ended up on the edit page without coming from a project page
      // gotta fetch the project again
      } else if(isEditMode){
        try{
          const res = await fetch(`/api/projects/${id}`);
          const data = await res.json();

          if(!res.ok){
            throw new AppError(data.message || "Server error", "backend");
          }

          // console.log('project from db');
          // console.log(data);
          setProject(data);
        } catch (err) {
          // console.error("Fetch error:", err);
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
          setIsLoading(false);
        }
      }
   }

    getProject();
  },[projectFromState, isEditMode]);

  useEffect(() => {
    const updateFields = () => {
      setTitle(project.title);
      setTags(project.tags);
      setDescription(project.description);
      setGithubUrl(project.githubUrl);
      setLiveUrl(project.liveUrl);
      setSelectedImage(project.imageUrl);
      setImageAlt(project.imageAlt);
    }
    if(isEditMode){
      updateFields();
    }
  }, [project]);

  useEffect(() => {
    if(successMessage.message){
      showToast();
    }
  }, [successMessage]);


  
  const handleSubmit = async (e) => {

    e.preventDefault();
    const url = isEditMode ? `/api/projects/${id}/edit` : `/api/projects`;
    const method = isEditMode ? "PUT" : "POST";

    const formData = new FormData();
    formData.append("title", title);
    formData.append("tags", tags);
    formData.append("description", description);
    formData.append("githubUrl", githubUrl);
    formData.append("liveUrl", liveUrl);
    formData.append("image", selectedImage);
    formData.append("imageAlt", imageAlt);
    // console.log(formData);


    try {
      const res = await fetch(url, {
        method,
        body: formData,
      });

      const data = await res.json();

      if(!res.ok){
        throw new AppError(data.message || "Server error", "backend");
      }

      if(data.validationErrors){
        setValidationErrors(data.validationErrors);
      } else {
        if(data.success){
          setProjectFromState(null); // useEffect will fire and fetch from db
        }
        setSuccessMessage(data);
        setValidationErrors([]);
      }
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
    }
  }

  // const arrToStr = (arr) => {
  //   if (!Array.isArray(arr)) return "";
  //   return arr.map(t => t.name).join(", ");
  // }

  if(userLoading) return <p>Loading data...</p>
  
  return (
    <div className={styles["main-container"]}>
      <AdminNav />
      <div className={styles["page-inner"]}>
        <div className={styles.hwrapper}>
          <h1 className={styles['page-title']}>{isEditMode ? "Edit project" :"Create new project"}</h1>
          <p id="status-message" className={`hidden ${styles['status-message']} ${successMessage.success ? `${styles.success}` : `${styles.failure}`}`}>{successMessage.message}</p>
        </div>
        { isLoading ? <p>Loading data...</p> : error ? <p>Error: {error}</p> :
        <>
          <form id="create-project-form" className={`${styles["create-project-form"]} ${validationErrors.length > 0 ? styles.error : ""}`} onSubmit={handleSubmit}>
            <div className={styles['form-inner']}>
              <ImageUploader className={styles['image-uploader']} setSelectedImage={setSelectedImage} oldImgUrl={project.imageUrl} isEditMode={isEditMode} />
              <div className={styles.vwrapper}>
                <label htmlFor="project-description-input">
                  <p className={styles.hwrapper}>Description {isEditMode && <button type="button" className={`${styles['reset-btn']} ${styles.btn}`} onClick={() => setDescription(project.description)}>Reset</button>}</p>
                  <textarea name="description" id="project-description-input" rows="6" value={description} onChange={e => setDescription(e.target.value)}></textarea>
                </label>
                <label htmlFor="project-title-input">
                  <p className={styles.hwrapper}>Title {isEditMode && <button type="button" className={`${styles['reset-btn']} ${styles.btn}`} onClick={() => setTitle(project.title)}>Reset</button>}</p>
                  <input type="text" name="title" id="project-title-input" value={title} onChange={e => setTitle(e.target.value)} />
                </label>
                <label htmlFor="project-tags-input">
                  <p className={styles.hwrapper}>Tags {isEditMode && <button type="button" className={`${styles['reset-btn']} ${styles.btn}`} onClick={() => setTags(project.tags)}>Reset</button>}</p>
                  <input type="text" name="tags" id="project-tags-input" value={tags} onChange={e => setTags(e.target.value)} />
                </label>
                <label htmlFor="project-githuburl-input">
                  <p className={styles.hwrapper}>Github URL {isEditMode && <button type="button" className={`${styles['reset-btn']} ${styles.btn}`} onClick={() => setGithubUrl(project.githubUrl)}>Reset</button>}</p>
                  <input type="text" name="githuburl" id="project-githuburl-input" value={githubUrl} onChange={e => setGithubUrl(e.target.value)} />
                </label>
                <label htmlFor="project-liveurl-input">
                  <p className={styles.hwrapper}>Live URL {isEditMode && <button type="button" className={`${styles['reset-btn']} ${styles.btn}`} onClick={() => setLiveUrl(project.liveUrl)}>Reset</button>}</p>
                  <input type="text" name="liveurl" id="project-liveurl-input" value={liveUrl} onChange={e => setLiveUrl(e.target.value)} />
                </label>
                <label htmlFor="project-imagealt-input">
                  <p className={styles.hwrapper}>Image alt{isEditMode && <button type="button" className={`${styles['reset-btn']} ${styles.btn}`} onClick={() => setImageAlt(project.imageAlt)}>Reset</button>}</p>
                  <input type="text" name="imagealt" id="project-imagealt-input" value={imageAlt} onChange={e => setImageAlt(e.target.value)} />
                </label>

                <button type="submit" className={`${styles.btn} ${styles['create-project-btn']}`}>{isEditMode ? "Update" :"Create"}</button>
              </div>
            </div>
          </form>
          <div className={styles["validation-errors-container"]}>
            {
              validationErrors.length > 0 &&           
              validationErrors.map((err, index) => {
                return (<p key={index} className={styles["validation-error"]}>{err.msg}</p>);
              })
            }
          </div>
        </> }
      </div>
    </div>
  );
}