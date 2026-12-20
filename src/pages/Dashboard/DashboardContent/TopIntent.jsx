/** @format */

import { useContext, useState } from "react";
import {
  ChannelContext,
  ContactContext,
  DashboardContext,
} from "../../../contexts/Context";
import { useLocation } from "react-router-dom";
import OrderStatus from "./OrderStatus";

export default function TopIntent({ topIntentHealth = [] } = {}) {
  const { topIntent } = useContext(DashboardContext);
  const { conversations } = useContext(ChannelContext);
  const { contacts } = useContext(ContactContext);

  const [topClick, setTopClick] = useState(false);

  const location = useLocation();

  const intent = location.pathname.includes("/intelligence")
    ? topIntentHealth
    : topIntent;
  const intentTags = Array.isArray(intent) ? intent : [];
  const conversationList = Array.isArray(conversations) ? conversations : [];

  function handleOrder(id) {
    setTopClick((prevId) => (prevId === id ? null : id));
  }

  // console.log(contacts);

  return (
    <>
      {intentTags.length > 0 && (
        <div className='border border-light-grey rounded-2xl p-4 flex flex-col gap-y-9 h-fit'>
          <h3 className='text-base font-semibold text-black'>
            Top Intent Tags
          </h3>
          {intentTags.map((data, index) => (
            <div className='flex flex-col gap-y-4' key={index}>
              <div
                className='flex items-center justify-between text-sm text-grey cursor-pointer'
                onClick={() => handleOrder(index)}>
                <span className='font-medium capitalize'>{data.tag}</span>
                <div className='flex items-center gap-1'>
                  <p className='font-normal'>{data.count}</p>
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

                {topClick === index && (
                  <OrderStatus
                    conversations={conversationList.filter(
                      (conversation) =>
                        String(conversation?.intentTag ?? "")
                          .trim()
                          .toLowerCase() ===
                        String(data.tag ?? "")
                          .trim()
                          .toLowerCase(),
                    )}
                    onClose={() => setTopClick(false)}
                  />
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
