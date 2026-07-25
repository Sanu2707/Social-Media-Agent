function ViewToggle({
  view,
  setView,
}) {
  return (
    <div className="flex gap-2 mb-6">

      <button
        onClick={() => setView("month")}
        className={`px-4 py-2 rounded ${
          view === "month"
            ? "bg-blue-600 text-white"
            : "bg-gray-200"
        }`}
      >
        Month
      </button>

      <button
        onClick={() => setView("week")}
        className={`px-4 py-2 rounded ${
          view === "week"
            ? "bg-blue-600 text-white"
            : "bg-gray-200"
        }`}
      >
        Week
      </button>

    </div>
  );
}

export default ViewToggle;