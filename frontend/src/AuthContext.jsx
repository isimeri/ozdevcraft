import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(undefined);
  const [userLoading, setUserLoading] = useState(true);
  const [userError, setUserError] = useState(null);

  const refreshUser = async () => {
    setUserLoading(true);
    try {
      const res = await fetch("http://localhost:8080/me", {
        credentials: "include"
      });
      const data = await res.json();
      setUser(data.user);
    } catch (err) {
      setUser(null);
      setUserError(err.message);
    } finally {
      setUserLoading(false);
    }
    
  };

  useEffect(() => {
    refreshUser();
  }, []);

  return (
    <AuthContext.Provider value={{ user, setUser, userLoading, userError, refreshUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
