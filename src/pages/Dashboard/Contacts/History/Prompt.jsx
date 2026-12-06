/** @format */

import { toast } from "react-toastify";
import { formatDateTime } from "../../../../utils/DateTime";
import ReactMarkdown from "react-markdown";

export default function Prompt({ messages }) {
  // console.log(messages);

  return (
    <div className=" h-110 overflow-scroll no-scrollbar">
      <div className="border-t border-t-light-grey pt-10 flex flex-col gap-y-5">
        <div className="flex flex-col gap-y-2.5">
          {messages?.map((data) => (
            <>
              {/*Client side */}
              {data.role === "user" && (
                <>
                  <h3 className="text-base font-semibold text-black">
                    Prompt Query
                  </h3>
                  <p className="text-sm font-normal text-grey leading-6">
                    {data.content}
                  </p>
                </>
              )}
              {/*Bot side */}
              <>
                <p className="text-sm font-normal text-grey leading-6">
                  {data.role === "assistant" && (
                    <>
                      <div className="flex flex-col gap-y-2.5">
                        <h3 className="text-base font-semibold text-black">
                          AI Response
                        </h3>
                        <p className="text-sm font-normal text-grey leading-6">
                          <ReactMarkdown>{data.content}</ReactMarkdown>
                        </p>
                      </div>

                      <div className="text-sm font-normal text-light-black flex items-center gap-x-4.5">
                        <span>{formatDateTime(data.createdAt)}</span>
                      </div>
                      <hr className="mt-12.5 mb-7.5 border border-light-grey" />
                    </>
                  )}
                  {/* <hr /> */}
                </p>
              </>
              {/*agent side */}
              <p className="text-sm font-normal text-grey leading-6">
                {data.role === "agent" && (
                  <>
                    <div className="flex flex-col gap-y-2.5">
                      <h3 className="text-base font-semibold text-black">
                        Live Agent Response
                      </h3>
                      <p className="text-sm font-normal text-grey leading-6">
                        <ReactMarkdown>{data.content}</ReactMarkdown>
                      </p>
                    </div>

                    <div className="text-sm font-normal text-light-black flex items-center mt-2 gap-x-4.5">
                      <span>{formatDateTime(data.createdAt)}</span>
                    </div>
                    <hr className="mt-12.5 mb-7.5 border border-light-grey" />
                  </>
                )}
              </p>
            </>
          ))}
        </div>
      </div>
    </div>
  );
}
