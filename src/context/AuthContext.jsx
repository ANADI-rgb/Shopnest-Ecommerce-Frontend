import { createContext, useContext, useState } from "react";
import { readStorage, writeStorage } from "../utils/helpers";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => readStorage("shopnest_user", null));

  const register = (details) => {
    const newUser = { id: Date.now(), name: details.name, email: details.email };
    writeStorage("shopnest_user", newUser);
    setUser(newUser);
    return newUser;
  };

  const login = (email) => {
    const logged = { id: Date.now(), name: email.split("@")[0], email };
    writeStorage("shopnest_user", logged);
    setUser(logged);
    return logged;
  };

  const logout = () => {
    localStorage.removeItem("shopnest_user");
    setUser(null);
  };

  return <AuthContext.Provider value={{user, register, login, logout}}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);