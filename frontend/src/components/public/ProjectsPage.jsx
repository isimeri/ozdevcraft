import { useEffect, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import Nav from "../partials/Nav";
import Footer from "../partials/Footer";
import Sidebar from "../partials/Sidebar";
import styles from "./ProjectsPage.module.css";


export default function PortfolioPage() {
  const [projects, setProjects] = useState([]);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // const [filterBy, setFilterBy] = useState("all");
  const [searchParams, setSearchParams] = useSearchParams();
  const tagFilter = searchParams.get('tag');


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
        // setFilterBy(tagFilter);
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
      <Nav />
      <Sidebar tagFilter={tagFilter} searchParams={searchParams} handleChange={handleChange} />
      <div className={styles["grid-wrapper"]}>
        <h1 className={styles['page-title']}>My projects</h1>
        <p className={styles['page-description']}>Some of the things I've worked on</p>
        <div className={styles["projects-grid"]}>
          {projects.map(p => {
            const url = '/projects/' + p.id;
            return <div className={styles['project-card']} key={p.id}>
              <Link to={url} >
                <div className={styles['project-card-image-wrapper']}>
                  <div className={styles['project-card-image']} style={{backgroundImage: `url(${p.imageUrl})`}}>
                  </div>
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
                    width="9.9542704mm"
                    height="11.591096mm"
                    viewBox="0 0 9.9542706 11.591096"
                    version="1.1"
                    id="svg5"
                    xmlns="http://www.w3.org/2000/svg"
                    xmlns:svg="http://www.w3.org/2000/svg">
                    <g
                      id="layer1"
                      style={{display:"inline"}}
                      transform="translate(-173.21061,-206.22808)">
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