import React, { useEffect, useState } from "react";
import { IntelligenceContext } from "./Context";
import api from "../api/axios";

export default function IntelligenceProvider({ children }) {
  const [operationalHealth, setOperationalHealth] = useState([]);
  const [customerSatisfaction, setCustomerSatisfaction] = useState([]);
  const [aiAgentPerformance, setAIAgentPerformance] = useState([]);
  const [costRoi, setCostRoi] = useState([]);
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
      .get("/dashboard/intelligence", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        // console.log(res.data);
        setOperationalHealth(res.data.operationalHealth);
        setCustomerSatisfaction(res.data.customerSatisfaction);
        setAIAgentPerformance(res.data.aiAndAgentPerformance);
        setCostRoi(res.data.costAndRoi);
      });
  }, [isAuthenticated]);

  return (
    <IntelligenceContext.Provider
      value={{
        operationalHealth,
        setOperationalHealth,
        customerSatisfaction,
        setCustomerSatisfaction,
        aiAgentPerformance,
        setAIAgentPerformance,
        costRoi,
        setCostRoi,
      }}
    >
      {children}
    </IntelligenceContext.Provider>
  );
}
