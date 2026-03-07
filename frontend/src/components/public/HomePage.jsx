import { useState, useEffect } from "react";
import {Link} from "react-router-dom";
import Nav from "../partials/Nav";
import Footer from "../partials/Footer";
import ProjectCard from "../partials/ProjectCard";
import styles from "./HomePage.module.css";
import { useAuth } from "../../AuthContext";
import {AppError, reportError} from "../../utils";

export default function HomePage() {
  const [recents, setRecents] = useState([]);
  const [projectsError, setProjectsError] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  
  const [validationErrors, setValidationErrors] = useState([]);
  const [submitSuccessMessage, setSubmitSuccessMessage] = useState({});

  useEffect(() => {
    // const controller = new AbortController();
    // abortu ruleaza mereu, din motive

    async function fetchRecents(){
      try {
        const url = '/api/projects/recent';
        // const res = await fetch(url, {
        //   signal: controller.signal
        // });
        const res = await fetch(url);

        const data = await res.json().catch(() => null);

        if(!res.ok){
          throw new AppError(data?.message || "Server error", "backend");
        }
        console.log("fetched projects: ", data);
        setRecents(data);

      } catch (err) {
        if(err instanceof AppError){
          setProjectsError(err.message);
        } else {
          reportError({
            type: "frontend_fetch_error",
            message: err.message,
            stack: err.stack,
            url: window.location.href,
            route: url
          });
          setProjectsError("Something went wrong. Try again later");
        }
      } finally {
        setIsLoading(false);
      }
    }

    fetchRecents();

    // return () => controller.abort();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const url = `/api/contacts`;
    const clientName = document.querySelector("#name-input").value;
    const clientEmail = document.querySelector("#email-input").value;
    const clientMessage = document.querySelector("#message-input").value;

    try {
      const res = await fetch(url, {
        method: "post",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({name: clientName, email: clientEmail, message: clientMessage})
      });

      const data = await res.json();

      if(res.status === 500){
        throw new AppError(data.message, "backend");
      }

      if(res.status === 400 && data.validationErrors){
        setValidationErrors(data.validationErrors);
      } else {
        setSubmitSuccessMessage(data);
        setValidationErrors([]);
      }
      
    } catch (err) {
      if(err instanceof AppError){
        setSubmitSuccessMessage({success: false, message: err.message});
      } else {
        reportError({
          type: "frontend_fetch_error",
          message: err.message,
          stack: err.stack,
          url: window.location.href,
          route: url
        });
        setSubmitSuccessMessage({success: false, message: "Something went wrong."});
      }
    }
  }

  // throw new Error("Manual crash triggered");

  return (
    <div className={styles["main-container"]}>
      <Nav />
      <div className={styles['page-inner']}>
        <section id="hero" className={`${styles['homepage-section']} ${styles['hero-section']}`}>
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
            <h1 className={styles['hero-title']}>Frontend and Backend Developer</h1>
            <p className={styles['hero-description']}>I use logic, creativity and love to make things.</p>
          </div>
        </section>
        <section id="about" className={`${styles['homepage-section']} ${styles['about-section']}`}>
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
        <section id="tech" className={`${styles['homepage-section']} ${styles['tech-section']}`}>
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
                <Link to={"/projects?tag=html"} >
                  <span>HTML</span>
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
                      d="M 22,6 H 8 v 3 h 13 v 3 h -1 v 9 h -2 v 1 H 6 V 21 H 4 v -6 h 4 v 3 h 8 L 15.955473,13.019558 4,13 V 10 H 3 V 6 H 2 V 2 H 22 M 24,0.01901761 H 0 V 7 h 1 v 6 h 1 v 10 h 2 v 1 l 16,0.09193 V 23 h 2 V 13 h 1 V 7 h 1"
                      id="path8812" />
                  </svg>
                </Link>
              </div>
              <div className={styles["tech-card"]}>
                <Link to={"/projects?tag=css"} >
                  <span>CSS</span>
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
                      d="m 22,6 h -1 v 3 3 h -1 v 9 h -2 v 1 H 6 V 21 H 4 v -6 h 4 v 3 h 8 L 15.955473,13.019558 3,13 V 9 H 17 V 6 H 2 V 2 H 22 M 24,0.01901761 H 0 V 7 h 1 v 7 h 1 v 9 h 2 v 1 l 16,0.09193 V 23 h 2 v -9 h 1 V 7 h 1"
                      id="path8812"/>
                  </svg>
                </Link>
              </div>
              <div className={styles["tech-card"]}>
                <Link to={"/projects?tag=javascript"} >
                  <span>JavaScript</span>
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
                      d="m 22,10 v 2 h -5 v 3 h 4 v 1 h 1 v 5 h -1 v 1 h -6 v -2 h 5 v -3 h -4 v -1 h -1 v -5 h 1 v -1 m -3,11 h -1 v 1 H 6 v -3 h 2 v 1 h 3 V 10 h 2 M 24.000011,0 H 0 v 24 h 24"
                      id="path8812"/>
                  </svg>
                </Link>
              </div>
              <div className={styles["tech-card"]}>
                <Link to={"/projects?tag=react"} >
                  <span>React</span>
                  <svg
                    viewBox="0 0 24 24"
                    role="presentation"
                    version="1.1"
                    id="svg8814"
                    xmlns="http://www.w3.org/2000/svg"
                    xmlns:svg="http://www.w3.org/2000/svg">
                    <defs
                      id="defs34254" />
                    <g
                      id="layer2"
                      transform="matrix(1,0,0,1.0428785,0,-0.14982375)">
                      <path
                        d="m 4.4895688,9.4990996 2e-7,-1.0200676 H 6.4373227 7.704669 8.3403046 V 7.42085 L 15.66131,7.42853 v 1.050502 h 0.655146 3.226875 v 1.0200356 h 2.44651 v 1.0169414 h 0.992079 v 2.402743 h -0.992081 v 0.962517 h -2.446508 l 3.1e-5,0.904582 h -3.226908 l -0.655144,-3.1e-5 v 1.08633 H 8.3403046 v -1.08633 h -0.635633 -3.215064 l -3.68e-5,-0.904519 H 2.003162 V 12.918752 H 0.98470097 V 10.516009 H 2.0031622 V 9.4990996 Z M 0.98470097,13.881301 V 14.78582 H 3.27121 l 3.7e-5,1.08633 h 3.1660755 1.2673441 v 1.067913 H 16.316454 V 15.87215 h 1.262726 3.223321 l -3.7e-5,-1.086327 h 2.179449 v -0.904522 h 1.021404 L 24,9.4991 H 22.981919 V 8.4810039 H 20.802464 V 7.42085 H 17.579143 16.316454 V 6.3734319 L 7.7046666,6.3499409 V 7.42085 l -1.2673441,3e-7 H 3.27121 v 1.0581825 l -2.28650903,0.00202 V 9.4991 H -3e-8 l -1e-6,4.382201 z"
                        id="path8812-7-5" />
                      <path
                        d="m 10.10402,4.0663906 0.883404,-0.5100338 0.973877,1.6868045 0.633674,1.0975547 0.317817,0.550476 0.916413,-0.529091 3.653851,6.344016 -0.909761,0.525251 0.327573,0.567373 1.613437,2.794556 -0.883377,0.510018 1.223255,2.11874 -0.880697,0.50847 0.49604,0.859166 -2.080837,1.201372 -0.49604,-0.859168 -0.833564,0.481259 -1.223254,-2.118738 -0.783376,0.452318 -1.613454,-2.794585 -0.327545,-0.567387 -0.940789,0.543165 L 6.510164,10.587751 7.4509534,10.044586 7.1331369,9.4941117 5.5256049,6.7097846 6.3089228,6.2574931 5.0657186,4.1042002 5.8993105,3.6229257 5.39008,2.7409126 7.4709165,1.5395411 7.9801471,2.4215543 8.8608164,1.9130996 Z M 4.5564881,3.2221871 3.7731517,3.6744466 4.9164062,5.6546214 3.9756353,6.1978185 5.558673,8.9397203 l 0.633672,1.0975517 -0.9248398,0.533957 4.3058935,7.458026 0.9248403,-0.533956 0.631363,1.093553 1.61166,2.791477 0.940768,-0.543195 1.089725,1.887458 0.783339,-0.452261 0.510702,0.884562 3.793447,-2.193959 -0.509049,-0.881698 0.881697,-0.509048 -1.089727,-1.887464 0.91812,-0.530077 -1.61166,-2.791478 -0.631345,-1.09352 L 18.72437,12.74594 14.43882,5.2761678 13.511386,5.8116224 12.877713,4.7140704 11.294657,1.9721366 10.378244,2.5012278 9.2332402,0.52206296 8.3515855,1.0310866 7.859235,0.17831048 4.0641371,2.3694101 Z"
                        id="path8812-7-5-9" />
                      <path
                        d="m 17.636113,6.2228456 0.883404,0.5100334 -0.973877,1.6868045 -0.633673,1.0975551 -0.317818,0.5504754 0.916413,0.529092 -3.667154,6.336335 -0.909761,-0.52525 -0.327573,0.567373 -1.613438,2.794555 -0.883377,-0.510018 -1.2232543,2.11874 L 8.0053074,20.87007 7.5092678,21.729237 5.4284307,20.527865 5.924472,19.668698 5.0909083,19.187439 6.3141623,17.068701 5.5307554,16.616436 7.1442091,13.821852 7.4718082,13.254496 6.531019,12.711332 l 3.660502,-6.3401764 0.94079,0.543165 0.317816,-0.5504743 1.607532,-2.7843271 0.783355,0.4522274 1.243204,-2.1532929 0.833592,0.4812746 0.509231,-0.8820131 2.080836,1.2013715 -0.50923,0.8820132 0.880669,0.5084547 z M 15.593449,0.99644065 14.810112,0.54418117 13.666858,2.524356 12.72605,1.9812231 11.143012,4.7231248 10.50934,5.8206767 9.5845002,5.2867205 5.2786079,12.744746 l 0.9248385,0.533957 -0.6313623,1.093553 -1.6116617,2.791478 0.9408064,0.54313 -1.089725,1.887459 0.783339,0.452261 -0.5107021,0.884562 3.7967477,2.188242 0.5090484,-0.881698 0.881697,0.509048 1.0897282,-1.887463 0.91812,0.530076 1.611661,-2.791477 0.631344,-1.093521 0.90709,0.523709 4.326238,-7.446281 L 17.828381,10.046327 18.462052,8.9487741 20.045108,6.2068405 19.128695,5.6777492 20.270201,3.6965647 19.388546,3.1875412 19.880897,2.3347651 16.0858,0.14366367 Z"
                        id="path8812-7-5-9-3"/>
                      <path
                        id="rect18435"
                        d="M 10.907155,10.563518 V 9.481781 h 2.173067 v 1.081737 h 1.108137 v 2.172227 h -1.108137 v 1.117677 h -2.17305 V 12.735745 H 9.8167179 v -2.172227 z" />
                    </g>
                  </svg>
                </Link>
              </div>
              <div className={styles["tech-card"]}>
                <Link to={"/projects?tag=node"} >
                  <span>Node + Express</span>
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
                      d="m 12,9 h -1 v 3 h 1 v 1 h 5 v 2 h -6 v 2 h 7 v -1 l 1,0.02144 V 12 h -1 v -1 h -5 v -1 h 6 V 8 h -7 z m 8,-3 v 2 h 2 v 8 h -2 v 2 h -4 v 2 h -2 -1 v 1 H 11 V 20 H 9 v 2 h 1 v 2 h 4 v -2 h 4 v -2 h 4 v -2 h 2 V 6 H 22 V 4 H 18 V 2 H 14 V 0 H 10 V 2 H 6.0315692 L 6,4 2,4.0169384 V 6 H 0 v 12 h 2 v 2 h 4 2 v -1 h 1 v -1 h 1 V 8 H 8 v 9 H 7 v 1 H 4 V 16 H 2 V 8 H 4 V 6 H 8 V 4 h 3 V 3 h 2 v 1 h 3 v 2 z"
                      id="path8812" />
                  </svg>
                </Link>
              </div>
              <div className={styles["tech-card"]}>
                <Link to={"/projects?tag=sql"} >
                  <span>SQL</span>
                  <svg
                    viewBox="0 0 24 24"
                    role="presentation"
                    version="1.1"
                    id="svg8814"
                    xmlns="http://www.w3.org/2000/svg"
                    xmlns:svg="http://www.w3.org/2000/svg">
                    <defs
                      id="defs8818" />
                    <g
                      id="g23858"
                      transform="matrix(1.2044137,0,0,1.2751709,-2.3631699,-2.649777)">
                      <path
                        d="M 7.0294954,2.077978 V 2.8415896 H 4.2831862 l 0.00312,0.8626769 -1.2190673,-1e-7 V 4.612053 H 1.9621178 v 2.086362 h 1.1051211 v 0.9688997 h 1.2190673 v 0.872352 h 2.7431892 v 0.778433 L 9.4979261,9.3179 l 5.0017259,1.997e-4 2.447175,4e-7 c -6e-6,-0.216521 -10e-7,-0.5911647 0,-0.7784331 h 2.610734 V 7.6673151 h 1.107122 V 6.698415 h 1.224132 l -2e-5,-2.086362 H 20.664683 V 3.7042669 H 19.557587 V 2.8415896 H 16.946853 V 2.0851814 Z"
                        id="path8812" />
                      <path
                        d="M 7.0294691,11.276076 V 10.340102 H 4.2831599 l 0.00315,-1.037876 h -1.215951 l 0.00312,-1.0378765 -1.1082674,-10e-8 -0.00312,3.9598286 h 1.1051474 v 1.041096 h 1.219041 v 0.972479 h 2.7431892 v 0.87817 l 9.9173319,10e-7 v -0.87817 h 2.610734 v -0.97248 h 1.107148 v -1.041096 h 1.224114 V 8.2643499 H 20.664683 V 9.302226 h -1.107122 v 1.037876 h -2.610734 v 0.943177 z"
                        id="path8812-6" />
                      <path
                        d="M 7.0294954,17.059139 V 16.123165 H 4.2831862 l 0.00315,-1.037876 h -1.215951 l 0.00312,-1.037876 H 1.9652378 l -0.00312,3.959828 h 1.1051474 v 1.041096 h 1.219041 v 0.972479 h 2.7431892 v 0.87817 l 9.9173316,1e-6 v -0.87817 h 2.610734 v -0.97248 h 1.107148 v -1.041096 h 1.224114 v -3.959828 h -1.224114 v 1.037876 h -1.107122 v 1.037876 h -2.610734 v 0.943177 z"
                        id="path8812-6-6" />
                    </g>
                  </svg>
                </Link>
              </div>
              <div className={styles["tech-card"]}>
                <Link to={"/projects?tag=nosql"} >
                  <span>NoSQL</span>
                  <svg
                    viewBox="0 0 24 24"
                    role="presentation"
                    version="1.1"
                    id="svg8814"
                    xmlns="http://www.w3.org/2000/svg"
                    xmlns:svg="http://www.w3.org/2000/svg">
                    <defs
                      id="defs8818" />
                    <g
                      id="g23858"
                      transform="matrix(1.2044137,0,0,1.2751709,-2.3631699,-2.649777)">
                      <path
                        d="M 7.0294954,2.077978 V 2.8415896 H 4.2831862 l 0.00312,0.8626769 -1.2190673,-1e-7 V 4.612053 H 1.9621178 v 2.086362 h 1.1051211 v 0.9688997 h 1.2190673 v 0.872352 h 2.7431892 v 0.778433 L 9.4979261,9.3179 l 5.0017259,1.997e-4 2.447175,4e-7 c -6e-6,-0.216521 -10e-7,-0.5911647 0,-0.7784331 h 2.610734 V 7.6673151 h 1.107122 V 6.698415 h 1.224132 l -2e-5,-2.086362 H 20.664683 V 3.7042669 H 19.557587 V 2.8415896 H 16.946853 V 2.0851814 Z"
                        id="path8812" />
                      <path
                        d="M 7.0294691,11.276076 V 10.340102 H 4.2831599 l 0.00315,-1.037876 h -1.215951 l 0.00312,-1.0378765 -1.1082674,-10e-8 -0.00312,3.9598286 h 1.1051474 v 1.041096 h 1.219041 v 0.972479 h 2.7431892 v 0.87817 l 9.9173319,10e-7 v -0.87817 h 2.610734 v -0.97248 h 1.107148 v -1.041096 h 1.224114 V 8.2643499 H 20.664683 V 9.302226 h -1.107122 v 1.037876 h -2.610734 v 0.943177 z"
                        id="path8812-6" />
                      <path
                        d="M 7.0294954,17.059139 V 16.123165 H 4.2831862 l 0.00315,-1.037876 h -1.215951 l 0.00312,-1.037876 H 1.9652378 l -0.00312,3.959828 h 1.1051474 v 1.041096 h 1.219041 v 0.972479 h 2.7431892 v 0.87817 l 9.9173316,1e-6 v -0.87817 h 2.610734 v -0.97248 h 1.107148 v -1.041096 h 1.224114 v -3.959828 h -1.224114 v 1.037876 h -1.107122 v 1.037876 h -2.610734 v 0.943177 z"
                        id="path8812-6-6" />
                    </g>
                  </svg>
                </Link>
              </div>
              <div className={styles["tech-card"]}>
                <Link to={"/projects?tag=php"} >
                  <span>PHP</span>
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
                      id="path8812"
                      d="M 5,6 V 7 H 3.03125 L 3,8 1,8.0175781 V 9 H 0 v 7 h 1 v 1 h 2 v 1 h 2 v 1 h 14 v -1 h 2 v -1 h 2 v -1 h 1 V 9 H 23 V 8 H 21 V 7 H 19 V 6 Z m 5,1 h 2 v 2 h 2 v 1 h 1 v 5 h -1 v -4 h -2 v 4 H 10 Z M 4,9 h 4 v 1 h 1 v 4 H 8 v 1 H 6 v 2 H 4 Z m 12,0 h 4 v 1 h 1 v 4 h -1 v 1 h -2 v 2 H 16 Z M 5,10 v 4 h 2 v -4 z m 12,0 v 4 h 2 v -4 z" />
                  </svg>
                </Link>
              </div>
              <div className={styles["tech-card"]}>
                <Link to={"/projects?tag=laravel"} >
                  <span>Laravel</span>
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
                      d="M 18,24 H 6 V 0 H 0 L 7.4e-4,18 H 24 v -6 h -6 z"
                      id="path8812" />
                  </svg>
                </Link>
              </div>
              <div className={styles["tech-card"]}>
                <Link to={"/projects?tag=python"} >
                  <span>Python</span>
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
                      d="M 8,1 V 0 h 8 v 1 h 1 v 1 h 1 v 7 h -1 v 1 h -1 v 1 H 7 v 1 H 6 v 1 H 5 v 5 H 2 V 17 H 1 V 16 H 0 V 8 H 1 V 7 H 2 V 6 H 12 V 5 H 6 V 2 H 7 V 1 Z m 1,2 h 2 V 1 H 9 Z"
                      id="path8812" />
                    <path
                      d="m 16,23 v 1 H 8 V 23 H 7 V 22 H 6 v -7 h 1 v -1 h 1 v -1 h 9 v -1 h 1 v -1 h 1 V 6 h 3 v 1 h 1 v 1 h 1 v 8 h -1 v 1 h -1 v 1 H 12 v 1 h 6 v 3 h -1 v 1 z m -1,-2 h -2 v 2 h 2 z"
                      id="path8812-6" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </section>
        <section id="recent-projects" className={`${styles['homepage-section']} ${styles['recent-projects-section']}`}>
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
              {isLoading ? <p>Loading data...</p> : projectsError ? <p className={styles.error}>Error: {projectsError}</p> :
              recents.map(p => <ProjectCard key={p.id} p={p} />)}
            </div>
          </div>
        </section>
        <section id="contact" className={`${styles['homepage-section']} ${styles['contact-section']}`}>
          <div className={styles['section-background']}></div>
          <div className={styles["decor-container"]}>
            <span className={styles.decor25}></span>
            <span className={styles.decor26}></span>
            <span className={styles.decor27}></span>
          </div>
          <div className={styles['section-inner']}>
            <div className={styles['contact-section-header']}>
              <h2 className={styles['section-title']}>Contact me</h2>
              {submitSuccessMessage.message && <p id="status-message" className={`${styles['status-message']} ${submitSuccessMessage.success ? `${styles.success}` : `${styles.failure}`}`}>{submitSuccessMessage.message}</p>}
            </div>
            <div className={styles["validation-errors-container"]}>
              {
                validationErrors.length > 0 &&           
                validationErrors.map((err, index) => {
                  return (<p key={index} className={styles["error"]}>{err.msg}</p>);
                })
              }
            </div>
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