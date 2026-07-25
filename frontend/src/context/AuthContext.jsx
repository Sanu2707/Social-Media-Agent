import { createContext, useContext, useEffect, useState } from "react";
import {
  getToken,
  loginUser,
  logoutUser,
  getCurrentUser,
} from "../services/authService";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [token, setToken] = useState(getToken());
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!token) {
      setUser(null);
      setLoading(false);
      return;
    }

    try {
      const payload = JSON.parse(atob(token.split(".")[1]));

      const now = Date.now() / 1000;

      // Token expired
      if (payload.exp < now) {
        logoutUser();
        setToken(null);
        setUser(null);
        setLoading(false);
        return;
      }

      const loadUser = async () => {
    try {
        const profile = await getCurrentUser();
        setUser(profile);
    }
    catch (err) {
        console.error(err);
        logout();
    }
};

loadUser();

      setLoading(false);
    } catch (err) {
      console.error("Authentication Error:", err);

      logoutUser();
      setToken(null);
      setUser(null);
      setLoading(false);
    }
  }, [token]);

  const login = async (credentials) => {
    const data = await loginUser(credentials);

    setToken(data.access_token);

    return data;
  };

  const logout = () => {
    logoutUser();
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        token,
        user,
        loading,
        login,
        logout,
        isAuthenticated: !!token,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}