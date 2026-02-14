import { useState, useEffect } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import {Link} from "react-router-dom";
import AdminNav from "../partials/AdminNav";
// import styles from "./ContactPage.module.css";


export default function AdminHomePage() {
  const [user, setUser] = useState(undefined);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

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

  if(user === null) return <Navigate to='/' />;

  return (
    <div className="main-container">
      <AdminNav setUser={setUser}/>
      {isLoading ? <p>Loading data...</p> : error ? <p>Error: {error}</p> : 
      <p>
        soy boy
      </p>
      }
      
      adminnu page
    </div>
  );
}