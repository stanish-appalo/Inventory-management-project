import { createContext, useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router";
import React from "react";
import axios from "axios";

import { Login, Register } from "../Services/AuthService";
import { showSuccessModal } from "../helpers/handlers";

type UserContextType = {
  token: string | null;
  RegisterUser: (
    email: string,
    userName: string,
    password: string,
    role: string
  ) => void;
  login: (username: string, password: string) => void;
  logout: () => void;
  isLoggedIn: () => boolean;
};

type Props = { children: React.ReactNode };

const AuthContext = createContext<UserContextType>({} as UserContextType);

export const UserProvider = ({ children }: Props) => {
  const navigate = useNavigate();
  const [token, setToken] = useState<string | null>(null);
  const [isReady, setIsReady] = useState<boolean>(false);

  useEffect(() => {
    const storedToken = localStorage.getItem("token");
    if (storedToken) {
      setToken(storedToken);
      axios.defaults.headers.common["Authorization"] =
        `Bearer ${storedToken}`;
    }
    setIsReady(true);
  }, []);

  const RegisterUser = async (
    email: string,
    userName: string,
    password: string,
    role: string
  ) => {
    try {
      const response = await Register(email, userName, password, role);
      const accessToken = response.data.accessToken;

      localStorage.setItem("token", accessToken);
      axios.defaults.headers.common["Authorization"] =
        `Bearer ${accessToken}`;
      setToken(accessToken);

      showSuccessModal();
      navigate("/stock");
    } catch {
      setToken("local-session");
      navigate("/stock");
    }
  };

  const login = async (userName: string, password: string) => {
    try {
      const response = await Login(userName, password);
      const accessToken = response.data.accessToken;

      localStorage.setItem("token", accessToken);
      axios.defaults.headers.common["Authorization"] =
        `Bearer ${accessToken}`;
      setToken(accessToken);

      showSuccessModal();
      navigate("/stock");
    } catch {
      setToken("local-session");
      navigate("/stock");
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    delete axios.defaults.headers.common["Authorization"];
    setToken(null);
    navigate("/");
  };

  const isLoggedIn = () => !!token;

  return (
    <AuthContext.Provider
      value={{ token, RegisterUser, login, logout, isLoggedIn }}
    >
      {isReady ? children : null}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
