/** @format */

import { useEffect, useState } from "react";
import { ContactContext } from "./Context";
import api from "../api/axios";
import { toast } from "react-toastify";

export default function ContactProvider({ children }) {
  const [contacts, setContacts] = useState([]);
  const [contactDetail, setContactDetail] = useState([]);
  const [isAuthenticated, setIsAuthenticated] = useState(() =>
    Boolean(localStorage.getItem("Token")),
  );

  async function getContactDetail(id) {
    const token = localStorage.getItem("Token");
    const headers = { Authorization: `Bearer ${token}` };

    try {
      const res = await api.get(`/dashboard/contacts/${id}`, { headers });
      setContactDetail(res.data);
      return res.data;
    } catch (err) {
      if (err.response?.status !== 401 && localStorage.getItem("Token")) {
        toast.error("Failed to load contact details.", {
          toastId: "contact-details-error",
        });
      }
      throw err;
    }
  }

  //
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
    const headers = { Authorization: `Bearer ${token}` };

    api
      .get("/dashboard/contacts", { headers })
      .then((res) => {
        setContacts(res.data.contacts || []);
      })
      .catch((err) => {
        if (err.response?.status !== 401 && localStorage.getItem("Token")) {
          toast.error("Failed to load contacts.", {
            toastId: "contacts-error",
          });
        }
      });
  }, [isAuthenticated]);
  return (
    <ContactContext.Provider
      value={{
        contacts,
        setContacts,
        contactDetail,
        setContactDetail,
        getContactDetail,
      }}
    >
      {children}
    </ContactContext.Provider>
  );
}
