import {useNavigate, Navigate} from "react-router-dom";
import Nav from "../partials/Nav";
import styles from "./AdminLoginPage.module.css";
import { useState, useEffect } from "react";
import { useAuth } from "../../AuthContext";


export default function AdminLoginPage() {
  const [error, setError] = useState();
  const {user, setUser, userLoading, refreshUser} = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const username = document.querySelector("#username-input").value;
    const password = document.querySelector("#password-input").value;
    const res = await fetch("http://localhost:8080/admin/login", {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password })
    });

    const data = await res.json();

    if (data.success) {
      await refreshUser();
      navigate("/admin/home"); // React redirect
    } else {
      setError(data.message);
    }
  }

  if(userLoading) return <p>Loading data...</p>
  if (user) return <Navigate to="/admin/home" />;

  return (
    <div className={styles["main-container"]}>
      <Nav />
      <div className={styles["form-wrapper"]}>
        <h1>Log in</h1>
        {error && <p className={styles['error']}>{error}</p>}
        <form action="/login" method="post" onSubmit={e => handleSubmit(e)}>
          <label htmlFor="username-input">Username
            <input type="text" name="username" id="username-input" required/>
          </label>
          <label htmlFor="password-input">Password
            <input type="password" name="password" id="password-input" required/>
          </label>
          <button type="submit" className={styles['btn']} >Log in</button>
        </form>
      </div>
    </div>
  );
}