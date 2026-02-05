import { useEffect, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
// import Nav from "./Nav";
import styles from "./PortfolioPage.module.css";


export default function PortfolioPage() {
  const [projects, setProjects] = useState([]);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const [searchParams, setSearchParams] = useSearchParams();
  const [tagFilter, setTagFilter] = searchParams.get('tag')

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
        console.error("Fetch error:", err);
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    getProjects();
  },[tagFilter]);


  return (
    <div className="main-container">
      {/* <Nav /> */}
      portfolio page
      <div className={styles["projects-grid"]}>
          {projects.map(p => {
            const url = '/projects/' + p.id;
            return <div className={styles['project-card']} key={p.id}>
              <Link to={url} >
                <div className={styles['project-card-image']} style={{backgroundImage: `url(${p.imageUrl})`}}>
                </div>
              </Link>
              <div className={styles["project-card-content"]}>
                <Link to={url} >
                  <h2 className={styles["project-card-title"]}>{p.title}</h2>
                </Link>
                <div className={styles["project-card-tags"]}>
                  {p.tags.map(tag => <span key={tag.id} className='project-tag'>{tag.name}</span>)}
                </div>
                <div className={styles.hwrapper}>
                  <a href={p.githubUrl} target="_blank" rel="noopener noreferrer">github</a>
                  <a href={p.liveUrl} target="_blank" rel="noopener noreferrer">live</a>
                </div>
              </div>
            </div>
          })}
        </div>
    </div>
  );
}