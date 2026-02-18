import { useState, useEffect } from "react";
import {Link} from "react-router-dom";
import Nav from "../partials/Nav";
import Footer from "../partials/Footer";
import ProjectCard from "../partials/ProjectCard";
import styles from "./HomePage.module.css";


export default function HomePage() {
  const [recents, setRecents] = useState([]);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const [validationErrors, setValidationErrors] = useState([]);
  const [successMessage, setSuccessMessage] = useState({});

  useEffect(() => {
    async function fetchRecents(){
      try {
      const url = '/api/projects/recent'
        const res = await fetch(url);

        if(!res.ok){
          throw new Error(`Server error: ${res.status}`);
        }

        const data = await res.json();
        console.log("fetched projects: ", data);
        setRecents(data);
      } catch (err) {
        console.error("Fetch error:", err);
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    }

    fetchRecents()
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const url = `http://localhost:8080/email`;
    const clientName = document.querySelector("#name-input").value;
    const clientEmail = document.querySelector("#email-input").value;
    const clientMessage = document.querySelector("#message-input").value;

    try {
      console.log(clientEmail, clientMessage, clientName);
      const res = await fetch(url, {
        method: "post",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({name: clientName, email: clientEmail, message: clientMessage})
      });

      // const data = await res.json();

      // if(data.validationErrors){
      //   setValidationErrors(data.validationErrors);
      // } else {
      //   setSuccessMessage(data);
      //   setValidationErrors([]);
      // }
      
    } catch (err) {
      setError("Oops! Something went wrong. Please try again later.");
    }
  }

  return (
    <div className={styles["main-container"]}>
      <Nav />
      <div className={styles['page-inner']}>
        <section id="hero" className={styles['hero-section']}>
          <div className={styles['section-background']}></div>
          <div className={styles["decor-container"]}>
            <span className={styles.decor1}></span>
            <span className={styles.decor2}></span>
            <span className={styles.decor3}></span>
            <span className={styles.decor4}></span>
            <span className={styles.decor5}></span>
            <span className={styles.decor6}></span>
          </div>
          <div className={styles['section-inner']}>
            <h1 className={styles['page-title']}>Frontend and Backend Developer</h1>
            <p className={styles['page-description']}>I use logic, creativity and love to make things.</p>
          </div>
        </section>
        <section id="about" className={styles['about-section']}>
          <div className={styles['section-background']}></div>
          <div className={styles["decor-container"]}>
            <span className={styles.decor7}></span>
            <span className={styles.decor8}></span>
            <span className={styles.decor9}></span>
            <span className={styles.decor10}></span>
            <span className={styles.decor11}></span>
          </div>
          <div className={styles['section-inner']}>
            <h2 className={styles['section-title']}>About me</h2>
            <div className={styles['about-content']}>
              <h3>I'm a web developer based in Bucharest, Romania</h3>
              <p>I feel comfortable in the frontend as well as in the backend. Like every web developer out there, I started my journey in the frontend. I've been working with <span className={styles.highlight}>HTML</span>, <span className={styles.highlight}>CSS</span> and <span className={styles.highlight}>JavaScript</span> for 8+ years now and I can confidently say that they represent my solid core. </p>
              <p>My curiosity, however, got the better of me, so, after achieving a strong grip over these three skills, I picked up <span className={styles.highlight}>React</span>, <span className={styles.highlight}>Node.js</span> with <span className={styles.highlight}>Express.js</span> and all the epic packages that everyone hanging out in the backend knows and loves. I started building cool full-stack apps, that need databases to reach their full potential, so I picked up both <span className={styles.highlight}>SQL</span> and <span className={styles.highlight}>NoSQL</span> and created beautiful things with them.</p>
              <p>All of the above wouldn't be possible without, of course, <span className={styles.highlight}>Git</span>, the version control system that is every developer's buddy.</p>
              <p>And since, as the saying goes, no true developer has mastery over only one programming language, I dived into <span className={styles.highlight}>PHP</span> + <span className={styles.highlight}>Laravel</span> and <span className={styles.highlight}>Python</span>. These skills are some of my more recent acquisitions and exploring them has been a blast so far.</p>
              <p>When I'm not in the dev trenches, you'll find me working out in the gym, cooking or dabbling with cybersec stuff.</p>
            </div>
          </div>
        </section>
        <section id="tech" className={styles['tech-section']}>
          <div className={styles['section-background']}></div>
          <div className={styles["decor-container"]}>
            <span className={styles.decor12}></span>
            <span className={styles.decor13}></span>
            <span className={styles.decor14}></span>
            <span className={styles.decor15}></span>
            <span className={styles.decor16}></span>
            <span className={styles.decor17}></span>
          </div>
          <div className={styles['section-inner']}>
            <h2 className={styles['section-title']}>My tech</h2>
            <div className={styles["tech-container"]}>
              <div className={styles["tech-card"]}>
                <Link to={"/projects?tag=html"} >HTML</Link>
              </div>
              <div className={styles["tech-card"]}>
                <Link to={"/projects?tag=css"} >CSS</Link>
              </div>
              <div className={styles["tech-card"]}>
                <Link to={"/projects?tag=javascript"} >JavaScript</Link>
              </div>
              <div className={styles["tech-card"]}>
                <Link to={"/projects?tag=react"} >React</Link>
              </div>
              <div className={styles["tech-card"]}>
                <Link to={"/projects?tag=node"} >Node + Express</Link>
              </div>
              <div className={styles["tech-card"]}>
                <Link to={"/projects?tag=sql"} >SQL</Link>
              </div>
              <div className={styles["tech-card"]}>
                <Link to={"/projects?tag=nosql"} >NoSQL</Link>
              </div>
              <div className={styles["tech-card"]}>
                <Link to={"/projects?tag=php"} >PHP</Link>
              </div>
              <div className={styles["tech-card"]}>
                <Link to={"/projects?tag=laravel"} >Laravel</Link>
              </div>
              <div className={styles["tech-card"]}>
                <Link to={"/projects?tag=python"} >Python</Link>
              </div>
            </div>
          </div>
        </section>
        <section id="recent-projects" className={styles['recent-projects-section']}>
          <div className={styles['section-background']}></div>
          <div className={styles["decor-container"]}>
            <span className={styles.decor18}></span>
            <span className={styles.decor19}></span>
            <span className={styles.decor20}></span>
            <span className={styles.decor21}></span>
            <span className={styles.decor22}></span>
            <span className={styles.decor23}></span>
            <span className={styles.decor24}></span>
          </div>
          <div className={styles['section-inner']}>
            <h2 className={styles['section-title']}>Recent work</h2>
            <div className={styles["projects-container"]}>
              {isLoading ? <p>Loading data...</p> : error ? <p>Error: {error}</p> :
              recents.map(p => <ProjectCard key={p.id} p={p} />)}
            </div>
          </div>
        </section>
        <section id="contact" className={styles['contact-section']}>
          <div className={styles['section-background']}></div>
          <div className={styles["decor-container"]}>
            <span className={styles.decor25}></span>
            <span className={styles.decor26}></span>
            <span className={styles.decor27}></span>
          </div>
          <div className={styles['section-inner']}>
            <h2 className={styles['section-title']}>Contact me</h2>
            <form action="/email" method="post" className={styles['contact-form']} onSubmit={e => handleSubmit(e)}>
              <div className={styles["form-inner"]}>
                <div className={styles["vwrapper"]}>
                  <label htmlFor="name-input">Name
                    <input type="text" name="name" id="name-input" required />
                  </label>
                  <label htmlFor="email-input">Email
                    <input type="email" name="email" id="email-input" required />
                  </label>
                </div>
                <label htmlFor="message-input">Message
                  <textarea name="message" id="message-input" rows="5" required></textarea>
                </label>
              </div>
              <button type="submit" className={styles.btn}>Send email</button>
            </form>
          </div>
        </section>
      </div>
      <Footer />
    </div>
  );
}