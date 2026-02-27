import { useState, useEffect } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../../AuthContext";
import {Link} from "react-router-dom";
import AdminNav from "../partials/AdminNav";
// import styles from "./AdminHomePage.module.css";


export default function AdminHomePage() {
  const {user, setUser, userLoading} = useAuth();
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();


  if(userLoading) return <p>Loading data...</p>;
  // if(!userLoading && user === null) return <Navigate to='/' />;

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