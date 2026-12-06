import React from "react";

export default function CSATByAgent({ by_agent }) {
  return (
    <div className="border border-light-grey h-fit rounded-2xl p-4 flex flex-col gap-y-9 ">
      {/*Text */}
      <div className="mt-2">
        <h3 className="text-base font-semibold text-black">
          CSAT by Live agent
        </h3>
        <span className="text-xs font-normal text-grey">
          Results across all channels.{" "}
        </span>
      </div>

      <div className="flex flex-col gap-y-4">
        <div className="grid grid-cols-[1fr_150px_100px] gap-2 items-center pb-3 border-b border-light-grey">
          <h3 className="text-sm font-semibold text-black">Name</h3>
          <h3 className="text-sm font-semibold text-black">Convos resolved</h3>
          <h3 className="text-sm font-semibold text-black">CSAT Score</h3>
        </div>

        {by_agent.length === 0 && "-"}

        {by_agent.length > 0 && (
          <div className="flex flex-col gap-3">
            {by_agent.map((data, index) => (
              <div
                key={index}
                className="border-b border-light-grey grid grid-cols-[1fr_150px_100px] gap-2 items-center pb-3 "
              >
                <h3 className="text-sm font-medium text-light-black">
                  {data.name}
                </h3>
                <h3 className="text-sm font-medium text-light-black text-center">
                  {data.conversationsResolved}
                </h3>
                <h3 className="text-sm font-medium text-light-black text-center">
                  {data.csat}
                </h3>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
