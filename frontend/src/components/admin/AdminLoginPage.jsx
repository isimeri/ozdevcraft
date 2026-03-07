import {useNavigate, Navigate} from "react-router-dom";
import Nav from "../partials/Nav";
import styles from "./AdminLoginPage.module.css";
import { useState, useEffect } from "react";
import { useAuth } from "../../AuthContext";
import { AppError, reportError } from "../../utils";


export default function AdminLoginPage() {
  const [error, setError] = useState();
  const {user, userLoading, refreshUser} = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const username = document.querySelector("#username-input").value;
    const password = document.querySelector("#password-input").value;

    try {
      const url = "http://localhost:8080/admin/login";
      const res = await fetch(url, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password })
      });

      const data = await res.json();

      if(!res.ok){
        throw new AppError(data.message || "Server error", "backend");
      }

      if (data.success) {
        await refreshUser();
        navigate("/admin/home"); // React redirect
      } else {
        setError(data.message);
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

  if(userLoading) return <p>Loading data...</p>
  if (user) return <Navigate to="/admin/home" />;

  return (
    <div className={styles["main-container"]}>
      <Nav />
      <div className={styles["page-inner"]}>
        <div className={styles["form-wrapper"]}>
          <h1>Log in</h1>
          {error && <p className={styles['error']}>{error}</p>}
          <form action="/login" method="post" className={styles['login-form']} onSubmit={e => handleSubmit(e)}>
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
    </div>
  );
}