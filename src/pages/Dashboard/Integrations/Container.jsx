/** @format */
import whatsapp from "../../../assets/Onboarding/socials/whatsapp.svg";
import web from "../../../assets/Onboarding/socials/website.svg";
import facebook from "../../../assets/Onboarding/socials/facebook.svg";
import ig from "../../../assets/Onboarding/socials/ig.svg";
import x from "../../../assets/Onboarding/socials/x.svg";
import email from "../../../assets/Dashboard/integrations/email.svg";
import { useContext, useState } from "react";
import Disconnect from "./Disconnect";
import Connect from "./Connect/Connect";
import { ChannelContext } from "../../../contexts/Context";
import ViewWhatsapp from "./Connect/Whatsapp/ViewWhatsapp";

export default function Container({ active }) {
  const { activeChannel } = useContext(ChannelContext);
  const list = [
    {
      svg: whatsapp,
      channel: "WhatsApp Business API",
      text: "Connect WhatsApp Business API to enable seamless customer conversations on WhatsApp.",
      button: "Connect",
      button2: "Disconnect",
    },
    {
      svg: web,
      channel: "Website Chat",
      text: "Create and add website chat functionality on your website to engage with visitors and convert prospects into customers.",
      button: "Connect",
      button2: "Disconnect",
    },
    {
      svg: facebook,
      channel: "Facebook Messenger",
      text: "Connect Facebook Messenger to engage with your customers on the world's largest social platform.",
      button: "Connect",
      button2: "Disconnect",
    },
    {
      svg: ig,
      channel: "Instagram",
      text: "Connect Instagram to reply to private messages and build strong brand connections.",
      button: "Connect",
      button2: "Disconnect",
      button3: "Connected",
      button4: "Disconnected",
    },
    {
      svg: x,
      channel: "X",
      text: "Connect X to reply to private messages and build strong brand connections.",
      button: "Connect",
      button2: "Disconnect",
    },
    {
      svg: email,
      channel: "Email",
      text: "Connect and Communicate with your business support inbox.",
      button: "Connect",
      button2: "Disconnect",
    },
  ];

  const [openModal, setOpenModal] = useState(null);
  const [detail, setDetail] = useState("");
  const [addWhatsappDropdown, setAddWhatsappDropdown] = useState(false);
  const [isAddingWhatsapp, setIsAddingWhatsapp] = useState(false);
  const [viewWhatsapp, setViewWhatsapp] = useState(false);
  const [channelStatus, setChannelStatus] = useState(() =>
    Object.fromEntries(list.map((item) => [item.channel, "none"])),
  );

  function normalizeChannel(channel) {
    return channel?.toLowerCase().replace(/[^a-z0-9]/g, "") || "";
  }

  // Check if a channel is active
  function isChannelActive(channelName) {
    const normalizedName = normalizeChannel(channelName);

    return activeChannel?.some((channel) => {
      const normalizedChannel = normalizeChannel(channel.channel);

      return (
        channel.status?.toLowerCase() === "active" &&
        (normalizedName.includes(normalizedChannel) ||
          normalizedChannel.includes(normalizedName))
      );
    });
  }

  function handleClick(index, channel) {
    setOpenModal(index);
    setDetail(channel);
    setIsAddingWhatsapp(false);
  }

  function handleConnect(channelName) {
    setChannelStatus((prev) => ({ ...prev, [channelName]: "connected" }));
    setOpenModal(null);
    setIsAddingWhatsapp(false);
  }

  function closeModal() {
    setOpenModal(null);
    setIsAddingWhatsapp(false);
    setViewWhatsapp(false);
  }

  const normalizedActive = active?.toLowerCase();

  const visibleList =
    normalizedActive === "whatsapp"
      ? list.filter((item) => item.channel === "WhatsApp Business API")
      : normalizedActive === "website"
        ? list.filter((item) => item.channel === "Website Chat")
        : normalizedActive === "social_media"
          ? list.filter((item) =>
              ["Facebook Messenger", "Instagram", "X"].includes(item.channel),
            )
          : normalizedActive === "email"
            ? list.filter((item) => item.channel === "Email")
            : list;

  function handleDisconnect(channelName) {
    setChannelStatus((prev) => ({ ...prev, [channelName]: "disconnected" }));

    setOpenModal(null);
  }

  function Dropdown() {
    setAddWhatsappDropdown((isOpen) => !isOpen);
  }

  //function to view all whatsapp number
  function viewAllWhatsapp() {
    setAddWhatsappDropdown(false);
    setViewWhatsapp(true);
  }

  //function to add more whatsapp number
  function AddNewWhatsapp(index, channel) {
    setAddWhatsappDropdown(false);
    handleClick(index, channel);
    setIsAddingWhatsapp(true);
  }
  return (
    <div className="grid grid-cols-4 items-center gap-10 relative">
      {visibleList.map((data, index) => {
        const status = channelStatus[data.channel] || "none";
        const isConnected =
          status === "connected" ||
          (isChannelActive(data.channel) && status !== "disconnected");

        return (
          <div
            key={index}
            className="border border-light-grey p-4.5 w-full rounded-lg flex flex-col gap-y-4"
          >
            <div className="flex items-center justify-between">
              <img className="w-fit" src={data.svg} alt="" />
              {/*Menu svg */}

              {data.channel === "WhatsApp Business API" && (
                <>
                  <svg
                    onClick={Dropdown}
                    className="cursor-pointer relative"
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M8 11.3333C8.26522 11.3333 8.51957 11.4387 8.70711 11.6262C8.89464 11.8138 9 12.0681 9 12.3333C9 12.5985 8.89464 12.8529 8.70711 13.0404C8.51957 13.228 8.26522 13.3333 8 13.3333C7.73478 13.3333 7.48043 13.228 7.29289 13.0404C7.10536 12.8529 7 12.5985 7 12.3333C7 12.0681 7.10536 11.8138 7.29289 11.6262C7.48043 11.4387 7.73478 11.3333 8 11.3333ZM8 6.66667C8.26522 6.66667 8.51957 6.77202 8.70711 6.95956C8.89464 7.1471 9 7.40145 9 7.66667C9 7.93188 8.89464 8.18624 8.70711 8.37377C8.51957 8.56131 8.26522 8.66667 8 8.66667C7.73478 8.66667 7.48043 8.56131 7.29289 8.37377C7.10536 8.18624 7 7.93188 7 7.66667C7 7.40145 7.10536 7.1471 7.29289 6.95956C7.48043 6.77202 7.73478 6.66667 8 6.66667ZM8 2C8.26522 2 8.51957 2.10536 8.70711 2.29289C8.89464 2.48043 9 2.73478 9 3C9 3.26522 8.89464 3.51957 8.70711 3.70711C8.51957 3.89464 8.26522 4 8 4C7.73478 4 7.48043 3.89464 7.29289 3.70711C7.10536 3.51957 7 3.26522 7 3C7 2.73478 7.10536 2.48043 7.29289 2.29289C7.48043 2.10536 7.73478 2 8 2Z"
                      fill="#667085"
                    />
                  </svg>
                  {addWhatsappDropdown && (
                    <div className="z-10 flex flex-col gap-x-2 absolute left-16 top-14 bg-white py-4 shadow-xl rounded-lg cursor-pointer text-sm font-medium text-[#2B2B2BCC]">
                      <div
                        className="flex items-center gap-3 cursor-pointer  hover:bg-light-grey p-3"
                        onClick={() => AddNewWhatsapp(index, data.channel)}
                      >
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 20 20"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M10.8332 7.50033C10.8332 7.04009 10.4601 6.66699 9.99984 6.66699C9.5396 6.66699 9.1665 7.04009 9.1665 7.50033V9.16699H7.49984C7.0396 9.16699 6.6665 9.54009 6.6665 10.0003C6.6665 10.4606 7.0396 10.8337 7.49984 10.8337H9.1665V12.5003C9.1665 12.9606 9.5396 13.3337 9.99984 13.3337C10.4601 13.3337 10.8332 12.9606 10.8332 12.5003V10.8337H12.4998C12.9601 10.8337 13.3332 10.4606 13.3332 10.0003C13.3332 9.54009 12.9601 9.16699 12.4998 9.16699H10.8332V7.50033Z"
                            fill="#2B2B2BCC"
                          />
                          <path
                            fillRule="evenodd"
                            clipRule="evenodd"
                            d="M9.99984 1.66699C5.39746 1.66699 1.6665 5.39795 1.6665 10.0003C1.6665 14.6027 5.39746 18.3337 9.99984 18.3337C14.6022 18.3337 18.3332 14.6027 18.3332 10.0003C18.3332 5.39795 14.6022 1.66699 9.99984 1.66699ZM3.33317 10.0003C3.33317 6.31843 6.31794 3.33366 9.99984 3.33366C13.6817 3.33366 16.6665 6.31843 16.6665 10.0003C16.6665 13.6822 13.6817 16.667 9.99984 16.667C6.31794 16.667 3.33317 13.6822 3.33317 10.0003Z"
                            fill="#2B2B2BCC"
                          />
                        </svg>

                        <span>Add Whatsapp Number</span>
                      </div>
                      <div
                        className="flex items-center gap-3 cursor-pointer  hover:bg-light-grey p-3"
                        onClick={viewAllWhatsapp}
                      >
                        {" "}
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 20 20"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M10.8332 7.50033C10.8332 7.04009 10.4601 6.66699 9.99984 6.66699C9.5396 6.66699 9.1665 7.04009 9.1665 7.50033V9.16699H7.49984C7.0396 9.16699 6.6665 9.54009 6.6665 10.0003C6.6665 10.4606 7.0396 10.8337 7.49984 10.8337H9.1665V12.5003C9.1665 12.9606 9.5396 13.3337 9.99984 13.3337C10.4601 13.3337 10.8332 12.9606 10.8332 12.5003V10.8337H12.4998C12.9601 10.8337 13.3332 10.4606 13.3332 10.0003C13.3332 9.54009 12.9601 9.16699 12.4998 9.16699H10.8332V7.50033Z"
                            fill="#2B2B2BCC"
                          />
                          <path
                            fillRule="evenodd"
                            clipRule="evenodd"
                            d="M9.99984 1.66699C5.39746 1.66699 1.6665 5.39795 1.6665 10.0003C1.6665 14.6027 5.39746 18.3337 9.99984 18.3337C14.6022 18.3337 18.3332 14.6027 18.3332 10.0003C18.3332 5.39795 14.6022 1.66699 9.99984 1.66699ZM3.33317 10.0003C3.33317 6.31843 6.31794 3.33366 9.99984 3.33366C13.6817 3.33366 16.6665 6.31843 16.6665 10.0003C16.6665 13.6822 13.6817 16.667 9.99984 16.667C6.31794 16.667 3.33317 13.6822 3.33317 10.0003Z"
                            fill="#2B2B2BCC"
                          />
                        </svg>
                        <span>View Whatsapp numbers</span>
                      </div>
                    </div>
                  )}
                  {viewWhatsapp && (
                    <div className="dropdown">
                      <div className="overlay" onClick={closeModal}></div>
                      <ViewWhatsapp onClose={closeModal} />
                    </div>
                  )}
                </>
              )}
            </div>
            <h3 className="text-sm font-semibold text-black">{data.channel}</h3>

            <p className="text-[10px] font-normal text-grey">{data.text}</p>

            <hr className="border border-light-grey" />

            <div className="w-full flex justify-end">
              <button
                type="button"
                onClick={() => handleClick(index, data.channel)}
                className={
                  isConnected
                    ? "border border-light-grey rounded-lg text-black p-1.5 cursor-pointer text-xs"
                    : "rounded-lg border border-bg p-1.5 text-xs font-medium text-bg cursor-pointer"
                }
              >
                {isConnected ? data.button2 : data.button}
              </button>

              {openModal === index &&
                (isConnected && !isAddingWhatsapp ? (
                  <Disconnect
                    detail={detail}
                    index={index}
                    onClose={closeModal}
                    onDisconnect={() => handleDisconnect(data.channel)}
                    isDisconnected={false}
                  />
                ) : (
                  <Connect
                    detail={detail}
                    onClose={closeModal}
                    onConnect={() => handleConnect(data.channel)}
                  />
                ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
