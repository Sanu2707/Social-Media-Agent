import { Link } from "react-router-dom";

function UpcomingSidebar({ schedules }) {
  const upcoming = [...schedules]
    .sort(
      (a, b) =>
        new Date(a.scheduled_time) -
        new Date(b.scheduled_time)
    )
    .slice(0, 5);

  return (
    <div className="bg-white rounded-lg shadow p-4">

      <h2 className="text-xl font-bold mb-4">
        Upcoming Posts
      </h2>

      {upcoming.length === 0 ? (
        <p className="text-gray-500">
          No scheduled posts.
        </p>
      ) : (
        upcoming.map((schedule) => (
          <Link
            key={schedule.id}
            to={`/drafts/${schedule.draft_id}`}
            className="block border-b py-3 hover:bg-gray-50"
          >
            <div className="font-semibold capitalize">
              {schedule.platform}
            </div>

            <div className="text-sm text-gray-600">
              {new Date(
                schedule.scheduled_time
              ).toLocaleString()}
            </div>
          </Link>
        ))
      )}
    </div>
  );
}

export default UpcomingSidebar;