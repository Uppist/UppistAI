import React from "react";
import { TimeConverter } from "../../../../utils/TImeConverter";
const safeMetricValue = (value) => {
  if (typeof value === "number" && Number.isFinite(value)) return value;
  if (typeof value === "string" && value.trim() !== "")
    return Number(value) || 0;
  if (Array.isArray(value)) return value.length;
  return 0;
};
export default function AIvsAgent({ aiVsLive }) {
  const list = [
    {
      order_name: "Closed tickets",
      ai: safeMetricValue(aiVsLive?.ai?.closedTickets),
      live_agent: aiVsLive?.liveAgent?.closedTickets,
    },
    {
      order_name: "Resolution rate",
      ai: `${safeMetricValue(aiVsLive?.ai?.resolutionRate)}%`,
      live_agent: `${safeMetricValue(aiVsLive?.liveAgent?.resolutionRate)}%`,
    },
    {
      order_name: "Avg. first response",
      ai: TimeConverter(safeMetricValue(aiVsLive?.ai?.avgFirstResponseSeconds)),
      live_agent: TimeConverter(
        safeMetricValue(aiVsLive?.liveAgent?.avgFirstResponseSeconds),
      ),
    },
    {
      order_name: "Avg. time to close",
      ai: TimeConverter(safeMetricValue(aiVsLive?.ai?.avgCloseSeconds)),
      live_agent: TimeConverter(
        safeMetricValue(aiVsLive?.liveAgent?.avgCloseSeconds),
      ),
    },
    {
      order_name: "CSAT",
      ai: safeMetricValue(aiVsLive?.ai?.csat),
      live_agent: aiVsLive?.liveAgent?.csat,
    },
  ];

  return (
    <div className="border border-light-grey rounded-2xl p-4 flex flex-col gap-y-9 h-fit">
      {/* Header */}
      <div className="mt-2">
        <h3 className="text-base font-semibold text-black">
          AI vs Live agent performance
        </h3>
      </div>

      {/* Table */}
      <div className="flex flex-col">
        {/* Table Header */}
        <div className="grid grid-cols-[1fr_100px_100px] items-center pb-3 border-b border-light-grey">
          <h3 className="text-sm font-semibold text-black">Metric</h3>

          <h3 className="text-sm font-semibold text-black">AI</h3>

          <h3 className="text-sm font-semibold text-black">Live agents</h3>
        </div>

        {/*  Rows */}
        <div className="flex flex-col">
          {list.map((data) => (
            <div
              key={data.order_name}
              className="grid grid-cols-[1fr_100px_100px] items-center py-3 border-b border-light-grey"
            >
              <h3 className="text-sm font-medium text-light-black">
                {data.order_name}
              </h3>

              <h3 className="text-sm font-medium text-light-black">
                {data.ai}
              </h3>

              <h3 className="text-sm font-medium text-light-black">
                {data.live_agent}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
