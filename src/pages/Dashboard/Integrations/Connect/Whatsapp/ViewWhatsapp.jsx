import React, { useContext, useEffect, useState } from "react";
import { ChannelContext } from "../../../../../contexts/Context";
import Disconnect from "../../Disconnect";

export default function ViewWhatsapp({ onClose }) {
  const { activeChannel } = useContext(ChannelContext);
  const [disconnectingChannel, setDisconnectingChannel] = useState(null);

  // console.log(activeChannel);

  const whatsapp = activeChannel.filter((data) => data.channel === "whatsapp");

  // console.log(whatsapp);

  useEffect(() => {
    console.log(disconnectingChannel);
  });
  return (
    <div className="absolute -mt-10.5  z-50 flex flex-col gap-y-4 w-141 bg-white rounded-lg p-8 items-end justify-center shadow-lg">
      {/*cancel icon */}
      <svg
        className="cursor-pointer flex"
        onClick={onClose}
        width="12"
        height="12"
        viewBox="0 0 12 12"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M0.75 11.236L5.993 5.993L11.236 11.236M11.236 0.75L5.992 5.993L0.75 0.75"
          stroke="#2B2B2B"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      <div className="flex flex-col gap-8.25 w-full">
        <div className="flex flex-col gap-1 items-center">
          <h3 className="text-[20px] font-semibold font-family text-bg">
            Whatsapp Business Number
          </h3>
          <p className="text-base font-normal font-family text-grey">
            All your connected WhatsApp lines, in one place.
          </p>
        </div>

        <div className="flex flex-col gap-1">
          {whatsapp.map((data, index) => (
            <div className="flex items-center justify-between" key={index}>
              <span className="capitalize text-sm font-medium text-black">
                {data.businessName || data.phoneNumberId}
              </span>
              <button
                type="button"
                className="text-sm font-medium text-bg cursor-pointer flex items-center"
                onClick={() => setDisconnectingChannel(data)}
              >
                Disconnect
              </button>
            </div>
          ))}
        </div>
      </div>
      {disconnectingChannel && (
        <Disconnect
          detail={`WhatsApp number ${disconnectingChannel.phoneNumberId}`}
          channelId={disconnectingChannel.id}
          onClose={() => setDisconnectingChannel(null)}
          onDisconnect={() => setDisconnectingChannel(null)}
        />
      )}
    </div>
  );
}
