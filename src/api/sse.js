/** @format */

// src/api/sse.js

import { fetchEventSource } from "@microsoft/fetch-event-source";
import { expireSession, isExpiredSessionError } from "./axios";

let abortController = null;

export function connectSSE({
  sessionId,
  onConnected,
  onAssistantMessage,
  onAgentMessage,
  onStatus,
  onError,
}) {
  // Close any previous connection

  abortController?.abort();

  abortController = new AbortController();

  const token = localStorage.getItem("Token");
  fetchEventSource(
    `${import.meta.env.VITE_API_URL}v1/conversations/${sessionId}/events`,
    {
      method: "GET",

      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "text/event-stream",
      },

      signal: abortController.signal,

      async onopen(response) {
        if (response.ok) {
          console.log("SSE Connected");
          return;
        }

        const responseBody = await response.clone().text();
        if (
          isExpiredSessionError({
            response: { status: response.status, data: responseBody },
          })
        ) {
          expireSession();
          abortController?.abort();
          return;
        }

        throw new Error("Unable to connect");
      },

      onmessage(event) {
        console.log(" RAW SSE:", {
          event: event.event,
          data: event.data,
        });

        if (!event.data) return;

        const data = JSON.parse(event.data);

        switch (event.event) {
          case "connected":
            onConnected?.(data);
            break;

          case "assistant_message":
            onAssistantMessage?.(data);
            break;

          case "agent_message":
            console.log("AGENT MESSAGE RECEIVED:", data);

            onAgentMessage?.(data);
            break;

          case "status":
            onStatus?.(data);
            break;

          case "ping":
            // Ignore keep-alive
            break;

          default:
            console.log("Unknown event:", event.event, data);
        }
      },

      onerror(error) {
        throw error;
      },
    },
  ).catch((error) => {
    if (error.name !== "AbortError") onError?.(error);
  });
}

export function disconnectSSE() {
  abortController?.abort();
  abortController = null;
}
