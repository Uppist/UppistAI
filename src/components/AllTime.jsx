/** @format */
import { useState } from "react";
import { createPortal } from "react-dom";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";

export default function AllTime({
  setIsText,
  onClose,
  data,
  setFilteredContacts,
  setHasActiveFilter,
  showCustomizeOption = false,
}) {
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const list = [
    "Today",
    "Yesterday",
    "Last 7 Days",
    "This month",
    "Last 30 Days",
    ...(showCustomizeOption ? ["Customize"] : []),
    "All time",
  ];

  function filterData(option) {
    const now = new Date();
    const sourceData = Array.isArray(data) ? data : [];

    const filtered = sourceData.filter((item) => {
      const date = new Date(item.createdAt);

      switch (option) {
        case "Today":
          return date.toDateString() === now.toDateString();

        case "Yesterday": {
          const yesterday = new Date();
          yesterday.setDate(now.getDate() - 1);
          return date.toDateString() === yesterday.toDateString();
        }

        case "Last 7 Days": {
          const last7 = new Date();
          last7.setDate(now.getDate() - 7);
          return date >= last7;
        }

        case "This month":
          return (
            date.getMonth() === now.getMonth() &&
            date.getFullYear() === now.getFullYear()
          );

        case "Last 30 Days": {
          const last30 = new Date();
          last30.setDate(now.getDate() - 30);
          return date >= last30;
        }

        case "All time":
        default:
          return true;
      }
    });

    setFilteredContacts?.(filtered);
    setHasActiveFilter?.(true);
    setIsText(option);
    onClose();
  }

  function handleCustomizeChange(range) {
    if (!Array.isArray(range) || range.length !== 2) return;

    const [start, end] = range;
    const startDate = new Date(start);
    const endDate = new Date(end);
    endDate.setHours(23, 59, 59, 999);

    const filtered = (Array.isArray(data) ? data : []).filter((item) => {
      const date = new Date(item.createdAt);
      return date >= startDate && date <= endDate;
    });

    setFilteredContacts?.(filtered);
    setHasActiveFilter?.(true);

    const formatDate = (date) =>
      date.toLocaleDateString(undefined, {
        month: "short",
        day: "numeric",
        year: "numeric",
      });

    setIsText(`${formatDate(startDate)} - ${formatDate(endDate)}`);
    setIsCalendarOpen(false);
    onClose();
  }

  return (
    <>
      {isCalendarOpen &&
        createPortal(
          <div
            className='fixed inset-0 z-9999 flex items-center justify-center bg-black/20'
            onClick={() => setIsCalendarOpen(false)}>
            <div
              className='relative rounded-lg bg-white p-3 shadow-2xl'
              onClick={(event) => event.stopPropagation()}>
              <Calendar
                selectRange
                onChange={handleCustomizeChange}
                maxDate={new Date()}
              />
            </div>
          </div>,
          document.body,
        )}
      {!isCalendarOpen && (
        <div
          className='flex absolute flex-col bg-white rounded-lg shadow-2xl p-4 gap-y-8 w-50 z-10'
          onClick={(event) => event.stopPropagation()}>
          {list.map((item, index) => (
            <div
              key={index}
              className='text-sm font-medium text-light-black cursor-pointer'
              onClick={() => {
                if (item === "Customize") {
                  setIsCalendarOpen(true);
                  return;
                }
                filterData(item);
              }}>
              {item}
            </div>
          ))}
        </div>
      )}
    </>
  );
}
