import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
export default function PeakHours({ peak }) {
  const peakData = Array.isArray(peak) ? peak : [];

  return (
    <div
      style={{ width: "100%", height: 400 }}
      className='border border-light-grey h-fit rounded-2xl p-4 flex flex-col gap-y-9 pr-0'>
      <div className='flex items-center gap-10'>
        <label htmlFor='' className='mt-2 text-base font-semibold text-black'>
          Peak Hours
        </label>

        <div className='flex items-center gap-5'>
          <div className='flex items-center gap-2'>
            <span className='text-xs font-normal text-[#667085]'>
              {" "}
              Busiest hour
            </span>
            <span className='text-xs font-semibold text-bg'> Busiest hour</span>
          </div>
          <div className='flex items-center gap-2'>
            <span className='text-xs font-normal text-[#667085]'>
              {" "}
              Quietest hour
            </span>
            <span className='text-xs font-semibold text-bg'> Busiest hour</span>
          </div>
        </div>
      </div>

      {peakData.length === 0 ? (
        "-"
      ) : (
        <ResponsiveContainer width='100%' height='100%'>
          <AreaChart
            data={peakData}
            margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
            {/* Grid lines in the background */}
            <CartesianGrid strokeDasharray='6 6' />

            {/* X and Y Axes mapping to keys in the data array */}
            <XAxis dataKey='hour' name='hour' />
            <YAxis strokeWidth={1} />

            {/* Interactive hover tooltip */}
            <Tooltip contentStyle={{ border: "none" }} />

            {/* Area definitions. type="monotone" creates a smooth curved line */}
            <Area
              type='monotone'
              dataKey='count'
              name='conversation'
              strokeWidth={4}
              stroke='#FF9200'
              fill='#FF9200'
              fillOpacity={0.3}
            />
          </AreaChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}
