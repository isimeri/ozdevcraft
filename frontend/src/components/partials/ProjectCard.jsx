import { Link } from 'react-router-dom';
import styles from './ProjectCard.module.css';

export default function ProjectCard({p}){

  const url = '/projects/' + p.id;

  return (
    <div className={styles['project-card']} key={p.id}>
      <Link to={url} >
        {/* <div className={styles['project-card-image-wrapper']}>
          <div className={styles['project-card-image']} style={{backgroundImage: `url(${p.imageUrl})`}}>
          </div>
        </div> */}
        <div className={styles['project-card-image-wrapper']}>
          <img src={p.imageUrl} className={styles['project-card-image']} loading="lazy" alt={p.imageAlt} />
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
  );
}