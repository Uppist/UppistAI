import { useContext } from "react";
import ActiveConversation from "../../DashboardContent/ActiveConversation";
import TopIntent from "../../DashboardContent/TopIntent";
import PeakHours from "./PeakHours";
import Performance from "./Performance";
import { IntelligenceContext } from "../../../../contexts/Context";

export default function Health({ list }) {
  const { operationalHealth } = useContext(IntelligenceContext);

  // console.log(operationalHealth);

  const performance = operationalHealth?.channelPerformance;
  const topIntent = operationalHealth?.topIntentTags;
  const conversation_volume = operationalHealth?.conversationVolumeByChannel;
  const peak = operationalHealth?.peakHours;

  return (
    <div className="flex flex-col  gap-y-10 mt-2 ">
      {/*first container */}
      <div className="grid grid-cols-6 gap-x-7 w-full">
        {list.map((data, index) => (
          <div
            className="border border-light-grey p-4 flex flex-col gap-y-2.5 rounded-lg"
            key={index}
          >
            <div className="flex items-center gap-x-2">
              <img src={data.svg} alt="" />
              <span className="text-xs font-normal text-grey">{data.text}</span>
            </div>
            <span className="text-xl font-semibold text-black">
              {data.number}
            </span>
            <p className="text-[10px] font-medium text-green">
              {data.increase}
            </p>
          </div>
        ))}
      </div>

      {/*Second container */}
      <div className="grid grid-cols-2 gap-x-10">
        <ActiveConversation conversation_volume={conversation_volume} />
        <PeakHours peak={peak} />
      </div>

      {/*third */}
      <div className="grid grid-cols-[70%_30%] gap-5 pr-5">
        <Performance performance={performance} />

        <TopIntent topIntentHealth={topIntent} />
      </div>
    </div>
  );
}
