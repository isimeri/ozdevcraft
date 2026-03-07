import { useState, useEffect } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../../AuthContext";
import {Link} from "react-router-dom";
import AdminNav from "../partials/AdminNav";
import AdminLoadingScreen from "./AdminLoadingScreen";
import {AppError, reportError} from "../../utils";
import styles from "./AdminHomePage.module.css";


export default function AdminHomePage() {
  const {user, userLoading} = useAuth();
  const [errors, setErrors] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [errorCardsOpenState, setErrorCardsOpenState] = useState([]);
  const [contactCardsOpenState, setContactCardsOpenState] = useState([]);
  const [isContactsLoading, setIsContactsLoading] = useState(true);
  const [isErrorsLoading, setIsErrorsLoading] = useState(true);
  const [contactsFetchError, setContactsFetchError] = useState(null);
  const [errorsFetchError, setErrorsFetchError] = useState(null);

  // fetcheaza erorile
  const getErrors = async () => {
    try {
      let url = "/api/errors";
      const res = await fetch(url);

      try {
        const data = await res.json();
        if (!res.ok) {
          // eroare din backend (e.g. a crapat db)
          throw new AppError(data.message, "backend");
        }

        const cardsOpenState = data.map(e => {
          return {id: e.id, isOpen: false}
        });

        console.log("uite erorile aicea", data);
        setErrorCardsOpenState(cardsOpenState);
        setErrors(data);
      } catch (err) {
        if(err.errorType === "backend"){
          // arunc eroarea la urmatorul catch
          throw err;
        }

        // eroare din frontend (e.g. nu poate accesa backend)
        // TODO: de dat in spate eroarea pt afisare in dashboard
        throw new AppError("Something went wrong. Please try again later.", "frontend");
      }
      
    } catch (err) {
      // console.log("Fetch error:", err);
      if(err instanceof AppError){
        setErrorsFetchError(err.message);
      } else {
        reportError({
          type: "frontend_fetch_error",
          message: err.message,
          stack: err.stack,
          url: window.location.href,
          route: url
        });
        setErrorsFetchError("Something went wrong. Try again later.");
      }
    } finally {
      setIsErrorsLoading(false);
    }
  };
  // fetcheaza mesajele
  const getContacts = async () => {
    try {
      let url = "/api/contacts";
      const res = await fetch(url);

      try {
        const data = await res.json();
        if (!res.ok) {
          // eroare din backend (e.g. a crapat db)
          throw new AppError(data.message, "backend");
        }

        const cardsOpenState = data.map(c => {
          return {id: c.id, isOpen: false}
        });

        console.log("uite erorile aicea", data);
        setContactCardsOpenState(cardsOpenState);
        setContacts(data);
      } catch (err) {
        if(err.errorType === "backend"){
          // arunc eroarea la urmatorul catch
          throw err;
        }

        // eroare din frontend (e.g. nu poate accesa backend)
        // TODO: de dat in spate eroarea pt afisare in dashboard
        throw new AppError("Something went wrong. Please try again later.", "frontend");
      }
      
    } catch (err) {
      // console.log("Fetch error:", err);
      if(err instanceof AppError){
        setContactsFetchError(err.message);
      } else {
        reportError({
          type: "frontend_fetch_error",
          message: err.message,
          stack: err.stack,
          url: window.location.href,
          route: url
        });
        setContactsFetchError("Something went wrong. Try again later.");
      }
    } finally {
      setIsContactsLoading(false);
    }
  };

  function getOpenStateById(id, arr){
    const card = arr.find(item => item.id === id);

    return card.isOpen || false;
  }

  function handleCardOpenClick(id, arr, setFunc){
    const card = arr.find(item => item.id === id);
    const filteredArray = arr.filter(item => item.id !== id);

    card.isOpen = !card.isOpen;
    filteredArray.push(card);
    setFunc(filteredArray);
  }

  useEffect(() => {
    getErrors();
  },[]);

  useEffect(() => {
    getContacts();
  },[]);

  if(userLoading) return <AdminLoadingScreen />;

  return (
    <div className={styles["main-container"]}>
      <AdminNav />
      <div className={styles["page-inner"]}>
        <h1 className={styles["page-title"]}>Welcome back, {user.username}!</h1>
        <section className={styles['errors-section']}>
        {isErrorsLoading ? <p>Loading errors...</p> : errorsFetchError ? <p className={styles.error}>Error: {errorsFetchError}</p> : errors.map(e => {
          return <div key={e.id} className={styles['error-card']}>
            <div className={styles.hwrapper}>
              <h2 className={styles['error-name']}>{e.id}: {e.name || "Error"} -- {e.hash.slice(e.hash.length - 10)}</h2>
              <button className={styles['toggle-btn']} onClick={() => handleCardOpenClick(e.id, errorCardsOpenState, setErrorCardsOpenState)}>Toggle</button>
            </div>
            { getOpenStateById(e.id, errorCardsOpenState) &&
              <div className="erorr-card-content">
                <p><span className={styles['faded-text']}>Message: </span>{e.message}</p>
                <p><span className={styles['faded-text']}>Stack: </span>{e.stack}</p>
                <p><span className={styles['faded-text']}>Hash: </span>{e.hash}</p>
                <p><span className={styles['faded-text']}>Count: </span>{e.count}</p>
                <p><span className={styles['faded-text']}>Status code: </span>{e.statusCode}</p>
                <p><span className={styles['faded-text']}>Route: </span>{e.route}</p>
                <p><span className={styles['faded-text']}>Method: </span>{e.method}</p>
                <p><span className={styles['faded-text']}>User ID: </span>{e.userId}</p>
                <p><span className={styles['faded-text']}>IP: </span>{e.ip}</p>
                <p><span className={styles['faded-text']}>User Agent: </span>{e.userAgent}</p>
                <p><span className={styles['faded-text']}>Source: </span>{e.source}</p>
                <p><span className={styles['faded-text']}>Line no: </span>{e.lineno}</p>
                <p><span className={styles['faded-text']}>Column no: </span>{e.colno}</p>
                <p><span className={styles['faded-text']}>Component stack: </span>{e.componentStack}</p>
                <p><span className={styles['faded-text']}>URL: </span>{e.url}</p>
                <p><span className={styles['faded-text']}>Last seen: </span>{e.lastSeen}</p>
                <p><span className={styles['faded-text']}>First seen: </span>{e.createdAt}</p>
                <p><span className={styles['faded-text']}>Resolved: </span>{e.isResolved}</p>
              </div>
            }
          </div>
        })
        }
        </section>

        <section className={styles['contacts-section']}>
        {isContactsLoading ? <p>Loading contacts...</p> : contactsFetchError ? <p className={styles.error}>Error: {contactsFetchError}</p> : contacts.map(c => {
          return <div key={c.id} className={styles['contact-card']}>
            <div className={styles.hwrapper}>
              <h2 className={styles['contact-name']}>{c.name} - {c.email}</h2>
              <button className={styles['toggle-btn']} onClick={() => handleCardOpenClick(c.id, contactCardsOpenState, setContactCardsOpenState)}>Toggle</button>
            </div>
            { getOpenStateById(c.id, contactCardsOpenState) && <p className={styles['contact-text']}>{c.contactText}</p>
            }
          </div>
        })

        }
        </section>
      </div>
    </div>
  );
}