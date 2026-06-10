import { useState } from "react";
import { ChevronLeft, ChevronRight, Calendar, Clock, FileText } from "lucide-react";
import { useEntryDates, useEntriesForDate } from "@/hooks/useEntries";

const DAY_NAMES = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function getDaysInMonth(year: number, month: number) {
  return new Date(year, month + 1, 0).getDate();
}

function getFirstDayOfWeek(year: number, month: number) {
  return new Date(year, month, 1).getDay();
}

function toDateStr(year: number, month: number, day: number): string {
  return `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

function formatEntryTime(createdAt: string): string {
  const date = new Date(createdAt + "Z");
  return date.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
}

function formatSelectedDate(dateStr: string): string {
  const [year, month, day] = dateStr.split("-").map(Number);
  const date = new Date(year, month - 1, day);
  return date.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export function CalendarPage() {
  const today = new Date();
  const [currentYear, setCurrentYear] = useState(today.getFullYear());
  const [currentMonth, setCurrentMonth] = useState(today.getMonth());
  const [selectedDate, setSelectedDate] = useState<string | null>(null);

  const { dates: entryDates } = useEntryDates();
  const { entries: dayEntries, loading: loadingEntries } = useEntriesForDate(
    selectedDate ?? "",
  );

  const daysInMonth = getDaysInMonth(currentYear, currentMonth);
  const firstDay = getFirstDayOfWeek(currentYear, currentMonth);

  const prevMonth = () => {
    setSelectedDate(null);
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear(currentYear - 1);
    } else {
      setCurrentMonth(currentMonth - 1);
    }
  };

  const nextMonth = () => {
    setSelectedDate(null);
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear(currentYear + 1);
    } else {
      setCurrentMonth(currentMonth + 1);
    }
  };

  const monthLabel = new Date(currentYear, currentMonth).toLocaleString(
    "default",
    { month: "long", year: "numeric" },
  );

  const prevMonthDays = getDaysInMonth(
    currentMonth === 0 ? currentYear - 1 : currentYear,
    currentMonth === 0 ? 11 : currentMonth - 1,
  );

  const isToday = (day: number) =>
    day === today.getDate() &&
    currentMonth === today.getMonth() &&
    currentYear === today.getFullYear();

  const handleDayClick = (day: number) => {
    const dateStr = toDateStr(currentYear, currentMonth, day);
    setSelectedDate(selectedDate === dateStr ? null : dateStr);
  };

  return (
    <div className="calendar-page">
      <div className="calendar-header">
        <div className="page-header">
          <Calendar />
          <h1 className="page-title">Calendar</h1>
        </div>
        <div className="calendar-nav">
          <button className="calendar-nav-btn" onClick={prevMonth}>
            <ChevronLeft />
          </button>
          <span className="calendar-month-label">{monthLabel}</span>
          <button className="calendar-nav-btn" onClick={nextMonth}>
            <ChevronRight />
          </button>
        </div>
      </div>

      <div className="calendar-layout">
        <div className="calendar-grid">
          {DAY_NAMES.map((d) => (
            <div className="calendar-day-header" key={d}>
              {d}
            </div>
          ))}

          {Array.from({ length: firstDay }, (_, i) => (
            <div
              className="calendar-day calendar-day--other-month"
              key={`prev-${i}`}
            >
              {prevMonthDays - firstDay + i + 1}
            </div>
          ))}

          {Array.from({ length: daysInMonth }, (_, i) => {
            const day = i + 1;
            const dateStr = toDateStr(currentYear, currentMonth, day);
            const hasEntry = entryDates.has(dateStr);
            const isSelected = selectedDate === dateStr;

            return (
              <div
                className={[
                  "calendar-day",
                  isToday(day) && "calendar-day--today",
                  hasEntry && "calendar-day--has-entry",
                  isSelected && "calendar-day--selected",
                ]
                  .filter(Boolean)
                  .join(" ")}
                key={day}
                onClick={() => handleDayClick(day)}
              >
                {day}
              </div>
            );
          })}
        </div>

        {selectedDate && (
          <div className="calendar-entries-panel fade-in">
            <div className="calendar-entries-header">
              <h3 className="calendar-entries-date">
                {formatSelectedDate(selectedDate)}
              </h3>
            </div>

            {loadingEntries ? (
              <p className="calendar-entries-loading">Loading...</p>
            ) : dayEntries.length === 0 ? (
              <div className="calendar-entries-empty">
                <FileText />
                <p>No entries on this day</p>
              </div>
            ) : (
              <div className="calendar-entries-list">
                {dayEntries.map((entry) => (
                  <div className="calendar-entry-card" key={entry.id}>
                    <div className="calendar-entry-time">
                      <Clock size={12} />
                      <span>{formatEntryTime(entry.created_at)}</span>
                    </div>
                    <p className="calendar-entry-text">
                      {entry.raw_text.length > 200
                        ? entry.raw_text.slice(0, 200) + "..."
                        : entry.raw_text}
                    </p>
                    {entry.automatic_thought && (
                      <p className="calendar-entry-thought">
                        {entry.automatic_thought}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
