import axios from "axios";

const API_URL = "http://localhost:8083/auth/";

export const Login = (email: string, password: string) => {
  return axios.post<{ accessToken: string }>(API_URL + "login", {
    email,
    password,
  });
};

export const Register = (
  email: string,
  userName: string,
  password: string,
  role: string
) => {
  return axios.post<{ accessToken: string }>(API_URL + "register", {
    email,
    name: userName,
    password,
    role,
  });
};
