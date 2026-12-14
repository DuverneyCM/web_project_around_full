import { getCurrentUser } from "../utils/api";
import { useState, useEffect } from "react";
import type { CurrentUser } from "../types/types";
import { AuthContext } from "./AuthContext";

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [currentUser, setCurrentUser] = useState<CurrentUser | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(() => localStorage.getItem("auth-token") !== null);

  function login(token:string, user:CurrentUser) {
    localStorage.setItem("auth-token", token);
    setCurrentUser(user);
    setIsAuthenticated(true);
  }
  function logout() {
    localStorage.removeItem("auth-token");
    setCurrentUser(null);
    setIsAuthenticated(false);
  }

  useEffect(() => {
    const token = localStorage.getItem("auth-token");
    if (!token) {
      return;
    }
    getCurrentUser(token)
      .then((user) => {
        setIsAuthenticated(true);
        setCurrentUser(user)
      })
      .catch(() => {
        localStorage.removeItem("auth-token");
      })
      .finally(() => {
        setIsLoading(false);
    });
  }, []);
  
  return (
    <AuthContext.Provider
      value={{ currentUser, isAuthenticated, isLoading, login, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}