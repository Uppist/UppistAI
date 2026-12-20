import React from "react";

export default function AllChannels({ selectedChannel, onSelect }) {
  const channels = ["All Channels", "WhatsApp", "Website", "Socials", "Email"];
  return (
    <div className='flex absolute flex-col bg-white rounded-lg shadow-2xl p-4 gap-y-8 w-50'>
      {channels.map((item, index) => (
        <button
          key={index}
          type='button'
          className={`text-left text-sm font-medium cursor-pointer ${
            selectedChannel === item
              ? "text-black"
              : "text-light-black"
          }`}
          aria-pressed={selectedChannel === item}
          onClick={() => onSelect(item)}>
          {item}
        </button>
      ))}
    </div>
  );
}
