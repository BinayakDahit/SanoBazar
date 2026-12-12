import React, { createContext, useContext, useEffect, useState } from "react";
import { apiRequest } from "../api";

const AuthContext = createContext(null);

const loadCachedUser = () => {
  try {
    const raw = localStorage.getItem("sb_profile");
    return raw ? JSON.parse(raw) : null;
  } catch {
    localStorage.removeItem("sb_profile");
    return null;
  }
};

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(() => localStorage.getItem("sb_token"));
  const [user, setUser] = useState(loadCachedUser);
  const [loading, setLoading] = useState(() => Boolean(localStorage.getItem("sb_token")));
  const [authError, setAuthError] = useState("");

  useEffect(() => {
    localStorage.removeItem("sb_user");
    localStorage.removeItem("sb_loggedIn");

    if (!token) return undefined;

    const controller = new AbortController();

    apiRequest("/auth/me", { token, signal: controller.signal })
      .then(({ user: currentUser }) => {
        localStorage.setItem("sb_profile", JSON.stringify(currentUser));
        setUser(currentUser);
        setAuthError("");
      })
      .catch((error) => {
        if (error.name === "AbortError") return;
        if (error.status === 401 || error.status === 404) {
          localStorage.removeItem("sb_token");
          localStorage.removeItem("sb_profile");
          setToken(null);
          setUser(null);
          setLoading(false);
        }
        setAuthError(error.message);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [token]);

  const saveSession = (session) => {
    localStorage.setItem("sb_token", session.token);
    localStorage.setItem("sb_profile", JSON.stringify(session.user));
    setToken(session.token);
    setUser(session.user);
    setLoading(false);
    setAuthError("");
    return session;
  };

  const signup = async ({ name, email, password }) => {
    const session = await apiRequest("/auth/signup", {
      method: "POST",
      body: JSON.stringify({ name, email, password }),
    });
    return saveSession(session);
  };

  const login = async ({ email, password }) => {
    const session = await apiRequest("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    });
    return saveSession(session);
  };

  const logout = () => {
    localStorage.removeItem("sb_token");
    localStorage.removeItem("sb_profile");
    setToken(null);
    setUser(null);
    setLoading(false);
    setAuthError("");
  };

  const value = {
    user,
    token,
    isLoggedIn: Boolean(user && token),
    loading,
    authError,
    signup,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => useContext(AuthContext);