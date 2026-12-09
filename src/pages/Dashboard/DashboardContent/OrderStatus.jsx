import { useState } from "react";

export default function OrderStatus({ onClose }) {
  //   const [eachClick, setEachClick] = useState(false);
  const conversations = [
    {
      initials: "NW",
      name: "Nora Williams",
      snippet: "I need help with my order",
      channel: "whatsapp",
      agent: "John",
    },
    {
      initials: "NW",
      name: "Nora James",
      snippet: "I need help with my order",
      channel: "whatsapp",
      agent: "John",
    },
    {
      initials: "NW",
      name: "Nora Collins",
      snippet: "I need help with my order",
      channel: "whatsapp",
      agent: "John",
    },
    {
      initials: "NW",
      name: "Nora Williams",
      snippet: "I need help with my order",
      channel: "whatsapp",
      agent: "John",
    },
  ];
  const contacts = [
    {
      name: "Sarah Collins",
      channel: "whatsapp",
      interaction: "12",
      date: "APR 1,2026 / 09:45 PM",
    },
  ];

  function eachConversation(id) {
    // setEachClick((prevId) => (prevId === id ? null : id));
    alert(id);
  }

  function eachContact(id) {
    alert(id);
  }
  return (
    <div className='dropdown'>
      {/*overlay */}

      <div className='overlay' onClick={onClose}></div>
      {/*User Container */}
      <div className='absolute flex flex-col gap-y-4  bg-white rounded-lg p-8 pl-15 pr-15 items-end justify-center '>
        <svg
          className='cursor-pointer flex'
          onClick={onClose}
          width='12'
          height='12'
          viewBox='0 0 12 12'
          fill='none'
          xmlns='http://www.w3.org/2000/svg'>
          <path
            d='M0.75 11.236L5.993 5.993L11.236 11.236M11.236 0.75L5.992 5.993L0.75 0.75'
            stroke='#2B2B2B'
            strokeWidth='1.5'
            strokeLinecap='round'
            strokeLinejoin='round'
          />
        </svg>

        <div className='flex flex-col gap-y-6.5 w-full h-140 overflow-scroll no-scrollbar'>
          {" "}
          <div className='flex flex-col gap-y-2 items-center'>
            <span className='text-xl font-semibold text-bg'>Order Status</span>
            <p className='text-grey text-base font-normal w-auto text-center'>
              Conversations and contacts currently tagged with this intent
              across all channels.{" "}
            </p>
          </div>
          {/**conversation */}
          <div className='flex flex-col gap-2.5'>
            <h2 className='font-semibold text-black text-base'>
              Conversations
            </h2>

            <div className='border border-[#E5E7EB] p-4.5 rounded-[14px]'>
              <div className='flex flex-col gap-2.5 '>
                {conversations.map((data, index) => (
                  <div
                    className='flex justify-between items-center gap-5 pb-4 pt-2 border-b   border-b-light-grey cursor-pointer hover:bg-border2 '
                    key={index}
                    onClick={() => eachConversation(data.name)}>
                    <div className='flex items-center gap-4 w-full'>
                      {/*Initials */}
                      <span className='w-9 h-9 rounded-full bg-border2 flex items-center justify-center text-xs font-bold text-black'>
                        {data.initials}
                      </span>
                      {/**details */}
                      <div className='flex flex-col gap-1 w-full'>
                        <div className='flex items-center justify-between'>
                          <div className='flex items-center gap-2.5'>
                            <h4 className='text-sm font-medium text-black'>
                              {data.name}
                            </h4>
                            <span className='border border-light-grey rounded-sm p-1.25 text-black text-[8px] font-normal capitalize '>
                              {data.channel}
                            </span>
                          </div>
                          <span className='text-[10px] font-normal text-[#667085]'>
                            10m ago
                          </span>
                        </div>
                        <div className='flex items-center justify-between'>
                          <span className='text-xs font-normal text-[#667085]'>
                            {data.snippet}
                          </span>
                          <span className='flex items-center gap-1 text-[10px] font-normal text-[#667085]'>
                            <svg
                              width='6'
                              height='6'
                              viewBox='0 0 6 6'
                              fill='none'
                              xmlns='http://www.w3.org/2000/svg'>
                              <rect
                                width='6'
                                height='6'
                                rx='3'
                                fill='#59C0B6'
                              />
                            </svg>{" "}
                            {data.agent} handling
                          </span>
                        </div>
                      </div>
                    </div>
                    {/*order svg */}
                    <svg
                      width='9'
                      className='rotate-180'
                      height='9'
                      viewBox='0 0 9 16'
                      fill='none'
                      xmlns='http://www.w3.org/2000/svg'>
                      <path
                        d='M7.74978 15.5008C7.55778 15.5008 7.36575 15.4278 7.21975 15.2808L0.21975 8.28079C-0.07325 7.98779 -0.07325 7.51275 0.21975 7.21975L7.21975 0.21975C7.51275 -0.07325 7.98779 -0.07325 8.28079 0.21975C8.57379 0.51275 8.57379 0.987785 8.28079 1.28079L1.81081 7.75076L8.28079 14.2207C8.57379 14.5137 8.57379 14.9888 8.28079 15.2818C8.13379 15.4278 7.94178 15.5008 7.74978 15.5008Z'
                        fill='#2B2B2B'
                      />
                    </svg>
                  </div>
                ))}
              </div>
            </div>
          </div>
          {/*contact */}
          <div className='flex flex-col gap-2.5'>
            {" "}
            <h2 className='font-semibold text-black text-base'>Contacts</h2>
            <div className='flex flex-col gap-2.5 '>
              {contacts.map((data, index) => (
                <div
                  className='border border-[#E5E7EB] p-4.5 rounded-[14px]'
                  key={index}>
                  <div className='pb-6 pt-2 border-b flex items-center justify-between  border-b-light-grey'>
                    <div className='flex items-center gap-2.5'>
                      <h4 className='text-sm font-medium text-black'>
                        {data.name}
                      </h4>
                      <span className='border border-light-grey rounded-sm p-1.25 text-black text-[8px] font-normal capitalize '>
                        {data.channel}
                      </span>
                    </div>{" "}
                    <span className='text-xs font-normal text-[#667085] tracking-[1px]'>
                      {data.interaction} interactions
                    </span>
                  </div>
                  <div className='flex items-center justify-between pt-3'>
                    <span className='text-[10px] font-normal text-[#667085]'>
                      {data.date}
                    </span>

                    <div
                      className='flex items-center gap-2.5 cursor-pointer'
                      onClick={() => eachContact(data.name)}>
                      <span className='text-xs font-normal text-[#667085]'>
                        View
                      </span>
                      {/*order svg */}
                      <svg
                        width='9'
                        className='rotate-180'
                        height='9'
                        viewBox='0 0 9 16'
                        fill='none'
                        xmlns='http://www.w3.org/2000/svg'>
                        <path
                          d='M7.74978 15.5008C7.55778 15.5008 7.36575 15.4278 7.21975 15.2808L0.21975 8.28079C-0.07325 7.98779 -0.07325 7.51275 0.21975 7.21975L7.21975 0.21975C7.51275 -0.07325 7.98779 -0.07325 8.28079 0.21975C8.57379 0.51275 8.57379 0.987785 8.28079 1.28079L1.81081 7.75076L8.28079 14.2207C8.57379 14.5137 8.57379 14.9888 8.28079 15.2818C8.13379 15.4278 7.94178 15.5008 7.74978 15.5008Z'
                          fill='#2B2B2B'
                        />
                      </svg>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
