import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: { "Content-Type": "application/json" },
  withCredentials: true,
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response.status === 401) {
      window.location.href = "/login";
      window.location.href = `/login?redirect=${encodeURIComponent(window.location.pathname)}`; //for eg . you did not log in, if you go to profile route directly, it is send you login page and after login is successful, it is redirect to profile page.
    }
    return Promise.reject(error);
  }
);
// This is without interceptors.why we need it ? because of if user got 401 status code by wrong password, it do not redirect to login page(protect for page refresh(login page -> login page))
export const authApi = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: { "Content-Type": "application/json" },
  withCredentials: true,
});

export default api;
