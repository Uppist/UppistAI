/** @format */

import { useNavigate } from "react-router-dom";
import { formatDateTime } from "../../../utils/DateTime";
import { useState } from "react";
import { CSVLink } from "react-csv";

export default function ContactContainer({ contacts, getContactDetail }) {
  const [dropdown, setDropdown] = useState(false);

  const navigate = useNavigate();
  function handleSvg(id) {
    setDropdown((prevId) => (prevId === id ? null : id));
  }

  async function handleView(contact) {
    await getContactDetail(contact.id);
    navigate(`?history`, {
      state: {
        name: contact.name,
        interaction:
          (contact.aiInteractionCount || 0) +
          (contact.agentInteractionCount || 0),
        work_email: contact.email,
        last_seen: contact.lastSeenAt,
        identifier: contact.indentifer,
        channel: contact.channel,
      },
    });
  }

  return (
    <div className='grid grid-cols-4 gap-10 '>
      {contacts?.map((data, index) => {
        const csvData = [
          {
            id: data.id || "",
            name: data.contactIdentifier || data.name || data.identifier || "",
            channel: data.channel || "",
            email: data.email || "",
            createdAt: data.createdAt || "",
          },
        ];

        const csvHeaders = [
          { label: "ID", key: "id" },
          { label: "Name", key: "name" },
          { label: "Channel", key: "channel" },
          { label: "Email", key: "email" },
          { label: "Created At", key: "createdAt" },
        ];

        return (
          <div
            className='border border-light-grey rounded-xl p-4 flex flex-col gap-y-6'
            key={data.id || index}>
            <div className='relative flex items-center justify-between'>
              <div className='flex items-center gap-x-2'>
                <span className='text-sm font-semibold text-black'>
                  {data.name || data.identifier}
                </span>
                <div className='p-1.5 rounded-sm border capitalize border-light-grey w-fit text-[8px] font-medium text-light-black'>
                  <span>{data.channel}</span>
                </div>
              </div>

              {/* Menu */}
              <svg
                onClick={() => handleSvg(index)}
                className='relative cursor-pointer'
                width='16'
                height='16'
                viewBox='0 0 16 16'
                fill='none'
                xmlns='http://www.w3.org/2000/svg'>
                <path
                  d='M8 11.3333C8.26522 11.3333 8.51957 11.4387 8.70711 11.6262C8.89464 11.8138 9 12.0681 9 12.3333C9 12.5985 8.89464 12.8529 8.70711 13.0404C8.51957 13.228 8.26522 13.3333 8 13.3333C7.73478 13.3333 7.48043 13.228 7.29289 13.0404C7.10536 12.8529 7 12.5985 7 12.3333C7 12.0681 7.10536 11.8138 7.29289 11.6262C7.48043 11.4387 7.73478 11.3333 8 11.3333ZM8 6.66667C8.26522 6.66667 8.51957 6.77202 8.70711 6.95956C8.89464 7.1471 9 7.40145 9 7.66667C9 7.93188 8.89464 8.18624 8.70711 8.37377C8.51957 8.56131 8.26522 8.66667 8 8.66667C7.73478 8.66667 7.48043 8.56131 7.29289 8.37377C7.10536 8.18624 7 7.93188 7 7.66667C7 7.40145 7.10536 7.1471 7.29289 6.95956C7.48043 6.77202 7.73478 6.66667 8 6.66667ZM8 2C8.26522 2 8.51957 2.10536 8.70711 2.29289C8.89464 2.48043 9 2.73478 9 3C9 3.26522 8.89464 3.51957 8.70711 3.70711C8.51957 3.89464 8.26522 4 8 4C7.73478 4 7.48043 3.89464 7.29289 3.70711C7.10536 3.51957 7 3.26522 7 3C7 2.73478 7.10536 2.48043 7.29289 2.29289C7.48043 2.10536 7.73478 2 8 2Z'
                  fill='#667085'
                />
              </svg>

              {dropdown === index && (
                <div className='absolute right-0 top-full z-20 mt-2 rounded-sm flex flex-col bg-white shadow-2xl '>
                  <CSVLink
                    data={csvData}
                    headers={csvHeaders}
                    filename={`${data.name || data.identifier || "contact"}.csv`}
                    onClick={() => setDropdown(null)}
                    className='flex items-center gap-x-2.5  p-4 text-sm font-medium text-grey cursor-pointer hover:bg-gray-200 no-underline whitespace-nowrap'>
                    <svg
                      width='20'
                      height='20'
                      viewBox='0 0 20 20'
                      fill='none'
                      xmlns='http://www.w3.org/2000/svg'>
                      <path
                        d='M13.3333 14.1667L9.99996 17.5L6.66663 14.1667M9.99996 17.5V10M16.6666 13.9524C17.6845 13.1117 18.3333 11.8399 18.3333 10.4167C18.3333 7.88536 16.2813 5.83333 13.75 5.83333C13.5679 5.73833 13.3975 5.73833 13.3051 5.58145C12.2183 3.73736 10.212 2.5 7.91663 2.5C4.46485 2.5 1.66663 5.29822 1.66663 8.75C1.66663 10.4718 2.36283 12.0309 3.48908 13.1613'
                        stroke='currentColor'
                        strokeWidth='1.66667'
                        strokeLinecap='round'
                        strokeLinejoin='round'
                      />
                    </svg>
                    <span>Download CSV</span>
                  </CSVLink>
                </div>
              )}
            </div>
            <hr className='border border-light-grey' />

            <div className='flex items-center justify-between'>
              <span className='text-[10px] font-medium text-grey'>
                {formatDateTime(data.createdAt)}
              </span>

              <div
                className='flex items-center gap-x-1.5 cursor-pointer p-2 hover:bg-gray-200'
                onClick={() => handleView(data)}>
                <span className='text-xs font-medium text-grey'>View</span>
                <svg
                  width='12'
                  height='12'
                  viewBox='0 0 12 12'
                  fill='none'
                  xmlns='http://www.w3.org/2000/svg'>
                  <path
                    d='M4.5 9L7.5 6L4.5 3'
                    stroke='#667085'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                </svg>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
