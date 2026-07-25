import { useEffect, useState } from "react";

import Layout from "../components/layout/Layout";

import CalendarGrid from "../components/calendar/CalendarGrid";
import MonthNavigation from "../components/calendar/MonthNavigation";
import WeekHeader from "../components/calendar/WeekHeader";
import CalendarStats from "../components/calendar/CalendarStats";
import ViewToggle from "../components/calendar/ViewToggle";
import UpcomingSidebar from "../components/calendar/UpcomingSidebar";

import { getSchedules } from "../services/scheduleService";
import { updateSchedule } from "../services/scheduleService";
import {
    DndContext,
} from "@dnd-kit/core";


function Calendar() {
  const [month, setMonth] = useState(new Date());
  const [events, setEvents] = useState([]);
  const [view, setView] = useState("month");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadSchedules();
  }, []);

  const loadSchedules = async () => {
    try {
      setLoading(true);

      const data = await getSchedules();

      setEvents(data);
    } catch (err) {
      console.error("Failed to load schedules:", err);
    } finally {
      setLoading(false);
    }
  };

  const previousMonth = () => {
    const newMonth = new Date(month);
    newMonth.setMonth(newMonth.getMonth() - 1);
    setMonth(newMonth);
  };

  const nextMonth = () => {
    const newMonth = new Date(month);
    newMonth.setMonth(newMonth.getMonth() + 1);
    setMonth(newMonth);
  };

  const handleDragEnd = async (
    event
) => {

    const {
        active,
        over,
    } = event;

    if (!over) return;

    const schedule =
        events.find(
            e => e.id === active.id
        );

    if (!schedule) return;

    const newDate =
        new Date(
            schedule.scheduled_time
        );

    newDate.setDate(
        over.id
    );

    await updateSchedule(

        schedule.id,

        {

            scheduled_time:
                newDate.toISOString(),

        }

    );

    loadSchedules();

};

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Page Title */}
        <h1 className="text-4xl font-bold mb-8">
          📅 Content Calendar
        </h1>

        {/* Statistics */}
        <CalendarStats schedules={events} />

        {/* View Toggle */}
        <ViewToggle
          view={view}
          setView={setView}
        />

        {/* Month Navigation */}
        <MonthNavigation
          currentMonth={month.toLocaleString("default", {
            month: "long",
            year: "numeric",
          })}
          onPrevious={previousMonth}
          onNext={nextMonth}
        />

        {/* Calendar Layout */}
        <div className="grid grid-cols-4 gap-6 mt-6">
          {/* Calendar */}
          <div className="col-span-3">
            <WeekHeader />

            {loading ? (
              <div className="bg-white rounded-lg shadow p-8 text-center">
                Loading schedules...
              </div>
            ) : (
                <DndContext onDragEnd={handleDragEnd}>
    <CalendarGrid
        month={month}
        events={events}
    />
</DndContext>
              
            )}
          </div>

          {/* Sidebar */}
          <div>
            <UpcomingSidebar schedules={events} />
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default Calendar;