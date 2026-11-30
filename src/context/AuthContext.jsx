import { createContext, useState } from "react";

const AuthContext = createContext();

export const AuthContextProvider = ({ children }) => {
  const [auth, setAuth] = useState(() => {
    const user = localStorage.getItem("user");
    const token = localStorage.getItem("token");

    if (!user || !token) {
      return { user: null, token: null, isLoading: false };
    }

    try {
      return { user: JSON.parse(user), token, isLoading: false };
    } catch (error) {
      localStorage.removeItem("user");
      localStorage.removeItem("token");
      console.error("Could not restore the saved user session:", error);
      return { user: null, token: null, isLoading: false };
    }
  });

  async function logout() {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    setAuth({ user: null, token: null, isLoading: false });
  }

  return (
    <AuthContext.Provider value={{ auth, setAuth, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;
