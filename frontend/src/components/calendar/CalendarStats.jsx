function CalendarStats({ schedules }) {
  const total = schedules.length;

  const linkedin = schedules.filter(
    (s) => s.platform === "linkedin"
  ).length;

  const twitter = schedules.filter(
    (s) => s.platform === "twitter"
  ).length;

  return (
    <div className="grid grid-cols-3 gap-4 mb-6">

      <div className="bg-white rounded-lg shadow p-4">

        <h3 className="text-gray-500">
          Total
        </h3>

        <p className="text-3xl font-bold">
          {total}
        </p>

      </div>

      <div className="bg-white rounded-lg shadow p-4">

        <h3 className="text-gray-500">
          LinkedIn
        </h3>

        <p className="text-3xl font-bold text-blue-600">
          {linkedin}
        </p>

      </div>

      <div className="bg-white rounded-lg shadow p-4">

        <h3 className="text-gray-500">
          Twitter
        </h3>

        <p className="text-3xl font-bold">
          {twitter}
        </p>

      </div>

    </div>
  );
}

export default CalendarStats;