import React from "react";

export default function AllChannels() {
  const channels = ["All Channels", "WhatsApp", "Website", "Socials", "Email"];
  return (
    <div className='flex absolute flex-col bg-white rounded-lg shadow-2xl p-4 gap-y-8 w-50'>
      {channels.map((item, index) => (
        <div
          key={index}
          className='text-sm font-medium text-light-black cursor-pointer'
          //   onClick={() => {
          //     filterData(item);
          //     onClose();
          //   }}
        >
          {item}
        </div>
      ))}
    </div>
  );
}
