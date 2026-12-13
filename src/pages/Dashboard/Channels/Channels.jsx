/** @format */

import { useNavigate, useParams } from "react-router-dom";
import FirstGrid from "./FirstGrid/FirstGrid";
import SecondGrid from "./SecondGrid/SecondGrid";
import ThirdGrid from "./ThirdGrid";
import { ChannelContext, UserContext } from "../../../contexts/Context";
import {
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import api from "../../../api/axios";
import { toast } from "react-toastify";
import { connectSSE } from "../../../api/sse";

export default function Channels() {
  const { type, id: sessionId } = useParams();
  const navigate = useNavigate();
  const openingSessionId = useRef(null);
  const loadedSessionId = useRef(null);
  // const [isClick, setIsClick] = useState(false);
  const [assignedUserId, setAssignedUserId] = useState("");
  const [isLoadingConversation, setIsLoadingConversation] = useState(false);
  const [selectedEmail, setSelectedEmail] = useState(null);
  const [selectedStatus, setSelectedStatus] = useState(null);
  const [details, setDetails] = useState({
    intent: "",
    ai_agent: "",
  });
  const {
    conversations,
    setEachConversations,
    setSelectedSessionId,
  } = useContext(ChannelContext);
  const { userDetails } = useContext(UserContext);
  const userRole = userDetails?.user?.role;

  const title =
    type === "whatsapp"
      ? "Whatsapp"
      : type === "website"
        ? "Website"
        : type === "email"
          ? "Email"
          : "Social Media";

  const filteredConversations = useMemo(() => {
    if (type === "whatsapp") {
      return conversations.filter((c) => c.channel === "whatsapp");
    }

    if (type === "website") {
      return conversations.filter((c) => c.channel === "web");
    }

    if (type === "chats") {
      return conversations.filter(
        (c) => c.channel === "instagram" || c.channel === "x",
      );
    }

    return [];
  }, [conversations, type]);

  const handleEmailClick = useCallback(async (email) => {
    const requestedSessionId = email?.sessionId ?? email?.session_id;
    if (!requestedSessionId) {
      toast.error("Conversation ID not found");
      return;
    }

    const conversation = filteredConversations.find(
      (item) =>
        String(item.sessionId ?? item.session_id) ===
        String(requestedSessionId),
    );

    if (!conversation) {
      toast.error("Conversation not found");
      return;
    }

    const conversationSessionId =
      conversation.sessionId ?? conversation.session_id;
    if (loadedSessionId.current === String(conversationSessionId)) return;
    if (openingSessionId.current === String(conversationSessionId)) return;
    openingSessionId.current = String(conversationSessionId);

    // console.log(conversation.sessionId);

    setIsLoadingConversation(true);
    const token = localStorage.getItem("Token");

    try {
      // Load the messages
      if (
        userRole === "admin" ||
        userRole === "owner"
      ) {
        const messageRes = await api.get(
          `/v1/conversations/${conversationSessionId}/messages`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );
        setEachConversations(messageRes.data.messages);
      } else {
        const agentRes = await api.get(
          `dashboard/conversations/${conversationSessionId}/messages`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );
        setEachConversations(agentRes.data.messages);
        console.log("agent response");
      }

      {
        type === "chats"
          ? setSelectedEmail(conversation.contactName)
          : setSelectedEmail(conversation.contactIdentifier);
      }
      setSelectedSessionId(conversationSessionId);
      setSelectedStatus(conversation.status);
      setDetails({
        intent: conversation.intentTag,
        ai_agent: conversation.aiAgentName,
      });
      loadedSessionId.current = String(conversationSessionId);

      if (String(sessionId) !== String(conversationSessionId)) {
        navigate(
          `/inbox/${type}/${encodeURIComponent(conversationSessionId)}`,
          { state: { showLoadingBar: false } },
        );
      }

      // Join conversation if agent/admin
      if (
        (userRole === "agent" && conversation?.status !== "resolved") ||
        userRole === "admin"
      ) {
        const joinRes = await api.post(
          `/dashboard/conversations/${conversationSessionId}/join`,
          {},
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("Token")}`,
            },
          },
        );

        setAssignedUserId(joinRes.data.ticket.assignedUserId);
        // console.log(joinRes.data);
      }
    } catch (err) {
      console.error(err.response);
      toast.error(err.response?.data?.error || "Failed to load conversation");
    } finally {
      setIsLoadingConversation(false);
      if (openingSessionId.current === String(conversationSessionId)) {
        openingSessionId.current = null;
      }
    }
  }, [
    filteredConversations,
    navigate,
    sessionId,
    setEachConversations,
    setSelectedSessionId,
    type,
    userRole,
  ]);

  useEffect(() => {
    if (!sessionId) return;

    const conversation = filteredConversations.find(
      (item) =>
        String(item.sessionId ?? item.session_id) === String(sessionId),
    );

    if (
      !conversation ||
      loadedSessionId.current ===
        String(conversation.sessionId ?? conversation.session_id)
    )
      return;

    void handleEmailClick(conversation);
  }, [
    filteredConversations,
    handleEmailClick,
    sessionId,
  ]);

  return (
    <>
      <div className='grid grid-cols-[25%_50%_25%] h-full'>
        <FirstGrid
          title={title}
          type={type}
          filteredConversations={filteredConversations}
          handleEmailClick={handleEmailClick}
        />
        <SecondGrid
          filteredConversations={filteredConversations}
          selectedEmail={selectedEmail}
          assignedUserId={assignedUserId}
          isLoadingConversation={isLoadingConversation}
          type={type}
          details={details}
          selectedStatus={selectedStatus}
        />
        <ThirdGrid
          filteredConversations={filteredConversations}
          details={details}
        />
      </div>
    </>
  );
}
