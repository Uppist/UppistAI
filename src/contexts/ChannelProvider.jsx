/** @format */

import { ChannelContext } from "./Context";
import api from "../api/axios";
import { connectSSE, disconnectSSE } from "../api/sse";
import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "react-toastify";

const getConversationSessionId = (value) =>
  value?.session_id ??
  value?.sessionId ??
  value?.conversation_id ??
  value?.conversationId ??
  null;

const getMessageContent = (value) =>
  value?.content ?? value?.message ?? value?.text ?? "";

const getMessageCreatedAt = (value) =>
  value?.created_at ?? value?.createdAt ?? new Date().toISOString();

export default function ChannelProvider({ children }) {
  const [conversations, setConversations] = useState([]);
  const [eachConversations, setEachConversations] = useState([]);
  const [selectedSessionId, setSelectedSessionId] = useState(null);
  const [activeChannel, setActiveChannel] = useState([]);
  const [isAuthenticated, setIsAuthenticated] = useState(() =>
    Boolean(localStorage.getItem("Token")),
  );
  const channelFetchErrorShown = useRef(false);

  const fetchChannelData = useCallback(async () => {
    const token = localStorage.getItem("Token");
    if (!token) return;
    const headers = { Authorization: `Bearer ${token}` };
    try {
      const [conversationRes, channelRes] = await Promise.all([
        api.get("/dashboard/conversations", { headers }),
        api.get("/channels", { headers }),
      ]);
      setConversations(
        conversationRes.data.conversations || conversationRes.data,
      );
      setActiveChannel(channelRes.data.channels || channelRes.data);
      channelFetchErrorShown.current = false;
    } catch (err) {
      if (
        err.response?.status !== 401 &&
        localStorage.getItem("Token") &&
        !channelFetchErrorShown.current
      ) {
        toast.error("Failed to load channel data.", {
          toastId: "channel-data-error",
        });
        channelFetchErrorShown.current = true;
      }
    }
  }, []);

  const selectedSessionIdRef = useRef(null);

  useEffect(() => {
    const syncAuthState = () => {
      setIsAuthenticated(Boolean(localStorage.getItem("Token")));
    };

    window.addEventListener("auth:token-updated", syncAuthState);
    window.addEventListener("auth:token-removed", syncAuthState);

    return () => {
      window.removeEventListener("auth:token-updated", syncAuthState);
      window.removeEventListener("auth:token-removed", syncAuthState);
    };
  }, []);

  useEffect(() => {
    selectedSessionIdRef.current = selectedSessionId;
  }, [selectedSessionId]);

  useEffect(() => {
    if (!isAuthenticated) return;

    fetchChannelData();
    const interval = setInterval(() => {
      fetchChannelData();
    }, 1500);

    return () => {
      clearInterval(interval);
    };
  }, [isAuthenticated, fetchChannelData]);
  //listen for incoming message
  useEffect(() => {
    if (!selectedSessionId || !isAuthenticated) return;

    connectSSE({
      sessionId: selectedSessionId,

      onConnected(data) {
        console.log("Connected", data);
      },

      onAssistantMessage(message) {
        const sessionId = getConversationSessionId(message);
        const content = getMessageContent(message);
        const createdAt = getMessageCreatedAt(message);

        if (!sessionId || sessionId !== selectedSessionIdRef.current) return;

        const normalizedMessage = {
          ...message,
          session_id: sessionId,
          sessionId,
          content,
          created_at: createdAt,
        };

        setEachConversations((prev) => {
          const alreadyExists = prev.some(
            (item) =>
              (item?.id &&
                normalizedMessage?.id &&
                item.id === normalizedMessage.id) ||
              (item?.created_at === normalizedMessage.created_at &&
                item?.content === normalizedMessage.content),
          );

          return alreadyExists ? prev : [...prev, normalizedMessage];
        });

        setConversations((prev) =>
          prev.map((conversation) => {
            const conversationSessionId =
              getConversationSessionId(conversation);

            return conversationSessionId === sessionId
              ? {
                  ...conversation,
                  last_message: content,
                  updated_at: createdAt,
                }
              : conversation;
          }),
        );
      },

      onAgentMessage(message) {
        const sessionId = getConversationSessionId(message);
        const content = getMessageContent(message);
        const createdAt = getMessageCreatedAt(message);

        if (!sessionId || sessionId !== selectedSessionIdRef.current) return;

        const normalizedMessage = {
          ...message,
          session_id: sessionId,
          sessionId,
          content,
          created_at: createdAt,
        };

        setEachConversations((prev) => {
          const optimisticIndex = prev.findIndex(
            (item) =>
              item?.optimistic &&
              item?.role === "agent" &&
              item?.content === content,
          );

          if (optimisticIndex !== -1) {
            return prev.map((item, index) =>
              index === optimisticIndex ? normalizedMessage : item,
            );
          }

          const alreadyExists = prev.some(
            (item) =>
              (item?.id &&
                normalizedMessage?.id &&
                item.id === normalizedMessage.id) ||
              (item?.created_at === normalizedMessage.created_at &&
                item?.content === normalizedMessage.content),
          );

          return alreadyExists ? prev : [...prev, normalizedMessage];
        });

        setConversations((prev) =>
          prev.map((conversation) => {
            const conversationSessionId =
              getConversationSessionId(conversation);

            return conversationSessionId === sessionId
              ? {
                  ...conversation,
                  last_message: content,
                  updated_at: createdAt,
                }
              : conversation;
          }),
        );
      },

      onStatus(status) {
        // setConversationStatus(status);
        console.log(status);
      },

      onError() {
        toast.error("Live chat connection failed.", {
          toastId: "live-chat-connection-error",
        });
      },
    });

    return () => disconnectSSE();
  }, [selectedSessionId, isAuthenticated]);

  return (
    <ChannelContext.Provider
      value={{
        conversations,
        setConversations,
        eachConversations,
        setEachConversations,
        activeChannel,
        setActiveChannel,
        selectedSessionId,
        setSelectedSessionId,
        fetchChannelData,
      }}
    >
      {children}
    </ChannelContext.Provider>
  );
}
