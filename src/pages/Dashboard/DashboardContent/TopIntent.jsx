/** @format */

import { useContext } from "react";
import { DashboardContext } from "../../../contexts/Context";
import { useLocation } from "react-router-dom";

export default function TopIntent(topIntentHealth) {
  const { topIntent } = useContext(DashboardContext);
  // console.log(topIntent);

  const location = useLocation();

  let intent = [];

  if (location.pathname.includes("/dashboard")) {
    intent = topIntent;
  } else if (location.pathname.includes("/intelligence")) {
    intent = topIntentHealth.topIntentHealth;
  }

  // console.log(intent);
  return (
    <>
      {intent.length > 0 && (
        <div className="border border-light-grey rounded-2xl p-4 flex flex-col gap-y-9 h-fit">
          <h3 className="text-base font-semibold text-black">
            Top Intent Tags
          </h3>
          {intent.map((data, index) => (
            <div className="flex flex-col gap-y-4" key={index}>
              <div className="flex items-center justify-between text-sm text-grey">
                <span className="font-medium">{data.tag}</span>
                <p className="font-normal">{data.count}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
