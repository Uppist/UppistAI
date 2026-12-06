import dayjs from "dayjs";
import React from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
export default function CSAT({ csat_trend }) {
  const data = Array.isArray(csat_trend?.series) ? csat_trend.series : [];
  return (
    <div
      style={{ width: "100%", height: 400 }}
      className="border border-light-grey h-fit rounded-2xl p-4 flex flex-col gap-y-9 pr-0"
    >
      <label htmlFor="" className="mt-2 text-base font-semibold text-black">
        CSAT Trend
      </label>
      {data.length === 0 ? (
        "-"
      ) : (
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={data}
            margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
          >
            {/* Grid lines in the background */}
            <CartesianGrid strokeDasharray="6 6" />

            {/* X and Y Axes mapping to keys in the data array */}
            <XAxis
              dataKey="label"
              tickFormatter={(value) => dayjs(value).format("MMMM D, YYYY")}
            />
            <YAxis strokeWidth={1} />

            {/* Interactive hover tooltip */}
            <Tooltip contentStyle={{ border: "none" }} />

            {/* Area definitions. type="monotone" creates a smooth curved line */}
            <Area
              type="monotone"
              dataKey="average"
              strokeWidth={4}
              stroke="#FF9200"
              fill="#FF9200"
              fillOpacity={0.3}
            />
          </AreaChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}
