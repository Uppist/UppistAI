/** @format */

export default function Performance({ performance }) {
  console.log(performance);
  return (
    <div className="flex flex-col gap-y-7.5 border border-light-grey p-4 rounded-2xl">
      <div className="flex flex-col gap-y-1.5">
        <h3 className="font-semibold text-black">
          Omni-Channel performance breakdown Results across all channels.
        </h3>
        <span className="text-sm font-normal text-grey">
          Results across all channels.
        </span>
      </div>

      <div className="grid grid-cols-6 w-full pb-6 border-b-2 border-b-light-grey">
        <span className="text-sm font-semibold text-light-black">Channel</span>
        <span className="text-sm font-semibold text-light-black text-center">
          Conversations
        </span>
        <span className="text-sm font-semibold text-light-black text-center">
         Average First Response
        </span>
        <span className="text-sm font-semibold text-light-black text-center">
          Resolution Time{" "}
        </span>
        <span className="text-sm font-semibold text-light-black text-center">
          Resolved by AI
        </span>
        <span className="text-sm font-semibold text-light-black text-center">
          SLA Compliance
        </span>
      </div>
      {performance.length === 0 && (
        <span className="text-black text-sm font-semibold flex w-full text-center items-center ">
          No data available
        </span>
      )}

      {performance.length > 0 &&
        performance.map((data, index) => (
          <div
            className="grid grid-cols-6 w-full pb-6 border-b-2 border-b-light-grey"
            key={index}
          >
            <span className="text-sm font-semibold text-light-black capitalize">
              {data.label}
            </span>
            <span className="text-sm font-semibold text-light-black text-center">
              {data.conversationCount}
            </span>
            <span className="text-sm font-semibold text-light-black text-center">
              {data.avgFirstResponseSeconds}s
            </span>
            <span className="text-sm font-semibold text-light-black text-center">
              {data.avgResolutionSeconds === null
                ? "-"
                : `${data.avgFirstResponseSeconds}s`}
            </span>
            <span className="text-sm font-semibold text-light-black text-center">
              {data.percentResolvedByAi}%
            </span>
            <span className="text-sm font-semibold text-light-black text-center">
              {data.slaCompliance || "-"}
            </span>
          </div>
        ))}
    </div>
  );
}
