/** @format */

import { useEffect, useState } from "react";
import api from "../../api/axios";
import { CreateIntentContext } from "../Context";

export default function CreateIntentProvider({ children }) {
  const [getIntents, setGetIntents] = useState([]);
  const [isAuthenticated, setIsAuthenticated] = useState(() =>
    Boolean(localStorage.getItem("Token")),
  );
  useEffect(() => {
    const syncAuthState = () => {
      setIsAuthenticated(Boolean(localStorage.getItem("Token")));
    };

    syncAuthState();
    window.addEventListener("auth:token-updated", syncAuthState);
    window.addEventListener("auth:token-removed", syncAuthState);

    return () => {
      window.removeEventListener("auth:token-updated", syncAuthState);
      window.removeEventListener("auth:token-removed", syncAuthState);
    };
  }, []);

  useEffect(() => {
    if (!isAuthenticated) return;

    const token = localStorage.getItem("Token");

    api
      .get("/dashboard/intents", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        console.log(res.data);
        setGetIntents(res.data.intents);
      });
  }, [isAuthenticated, setGetIntents]);

  return (
    <CreateIntentContext.Provider value={{ getIntents, setGetIntents }}>
      {children}
    </CreateIntentContext.Provider>
  );
}
