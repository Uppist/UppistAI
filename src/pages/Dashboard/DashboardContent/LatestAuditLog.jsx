import { Link } from "react-router-dom";
import { useContext } from "react";
import { AuditContext } from "../../../contexts/Context";
import { getInitials } from "../../../utils/dashboardUtils";
import { formatTime } from "../../../utils/Time";
export default function LatestAuditLog() {
  const { auditLog } = useContext(AuditContext);
  const recentAudit = (Array.isArray(auditLog) ? [...auditLog] : [])
    .sort((a, b) => {
      const aCreatedAt = new Date(a.createdAt).getTime();
      const bCreatedAt = new Date(b.createdAt).getTime();
      return (
        (Number.isFinite(bCreatedAt) ? bCreatedAt : 0) -
        (Number.isFinite(aCreatedAt) ? aCreatedAt : 0)
      );
    })
    .slice(0, 5);

  // console.log(auditLog)
  return (
    <div className="border border-light-grey rounded-2xl p-4 flex flex-col gap-y-9 h-fit">
      <div className="flex items-center justify-between">
        <div className="mt-2">
          <h3 className="text-base font-semibold text-black">Audit Logs</h3>
          <span className="text-xs font-normal text-grey">
            Results across all channels.
          </span>
        </div>
        <Link to="/audit_logs">
          <button className="flex items-center gap-x-1 text-xs font-normal text-grey cursor-pointer">
            View all
            <svg
              className="rotate-180"
              width="12"
              height="12"
              viewBox="0 0 20 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M12.6041 17.5837L5.58331 10.5837C5.49997 10.5003 5.44081 10.41 5.40581 10.3128C5.37081 10.2156 5.35358 10.1114 5.35414 10.0003C5.35414 9.88921 5.37164 9.78505 5.40664 9.68783C5.44164 9.5906 5.50053 9.50033 5.58331 9.41699L12.6041 2.39616C12.7986 2.20171 13.0416 2.10449 13.3333 2.10449C13.625 2.10449 13.875 2.20866 14.0833 2.41699C14.2916 2.62533 14.3958 2.86838 14.3958 3.14616C14.3958 3.42394 14.2916 3.66699 14.0833 3.87533L7.95831 10.0003L14.0833 16.1253C14.2778 16.3198 14.375 16.5595 14.375 16.8445C14.375 17.1295 14.2708 17.3759 14.0625 17.5837C13.8541 17.792 13.6111 17.8962 13.3333 17.8962C13.0555 17.8962 12.8125 17.792 12.6041 17.5837Z"
                fill="#2B2B2B"
                fillOpacity="0.8"
              />
            </svg>
          </button>
        </Link>
      </div>

      <div className="flex flex-col gap-y-5">
        {recentAudit.map((audit, index) => {
          const name = audit.user.name || audit.identifier || "Unknown contact";
          const interactions =
            (Number(audit.aiInteractionCount) || 0) +
            (Number(audit.agentInteractionCount) || 0);

          return (
            <div
              key={audit.id || `${name}-${index}`}
              className="border-b border-b-light-grey flex items-center justify-between pb-2.5"
            >
              <div className="flex items-center gap-x-2.5">
                <div className="w-9 h-9 rounded-full bg-border2 flex items-center justify-center text-xs font-bold text-black">
                  <span>{getInitials(name)}</span>
                </div>

                <div>
                  <div className="flex items-center gap-x-2">
                    <span className="text-sm font-medium text-blacks">
                      {name}
                    </span>
                    {audit.channel === null ? (
                      ""
                    ) : (
                      <div className="border border-light-grey px-1.5 py-1 flex items-center rounded-sm">
                        <span className="text-[8px] font-medium text-light-black capitalize">
                          {audit.channel || "—"}
                        </span>
                      </div>
                    )}
                  </div>
                  <span className="text-xs font-normal text-grey">
                    {audit.actionLabel}
                  </span>
                </div>
              </div>

              <div className="flex flex-col gap-y-2.5 items-end">
                <span className="text-[10px] font-light text-grey">
                  {audit.createdAt &&
                  Number.isFinite(new Date(audit.createdAt).getTime())
                    ? formatTime(audit.createdAt)
                    : ""}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
