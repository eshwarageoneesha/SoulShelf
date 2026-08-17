import { createContext, useContext, useMemo, useState } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("soulshelf_user");
    return saved ? JSON.parse(saved) : null;
  });

  function login(data) {
    localStorage.setItem("soulshelf_token", data.token);
    localStorage.setItem("soulshelf_user", JSON.stringify(data.user));
    setUser(data.user);
  }

  function logout() {
    localStorage.removeItem("soulshelf_token");
    localStorage.removeItem("soulshelf_user");
    setUser(null);
  }

  const value = useMemo(
    () => ({ user, login, logout, isLoggedIn: Boolean(user) }),
    [user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
