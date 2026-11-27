/** @format */

import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

export function expireSession() {
  if (!localStorage.getItem("Token")) return;

  localStorage.removeItem("Token");
  window.dispatchEvent(new Event("auth:token-removed"));
  window.dispatchEvent(new Event("auth:session-expired"));
}

export const isExpiredSessionError = (error) => {
  if (error.response?.status === 401) return true;

  const responseData = error.response?.data;
  const message =
    typeof responseData === "string"
      ? responseData
      : [responseData?.message, responseData?.error, responseData?.detail]
          .filter((value) => typeof value === "string")
          .join(" ");

  return /(?:token|jwt|session).{0,30}expired|expired.{0,30}(?:token|jwt|session)/i.test(
    message,
  );
};

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (isExpiredSessionError(error)) expireSession();
    return Promise.reject(error);
  },
);

export default api;
