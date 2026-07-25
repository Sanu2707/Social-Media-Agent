function ScheduleButton({
  onClick,
}) {
  return (
    <button
      onClick={onClick}
      className="
      bg-indigo-600
      hover:bg-indigo-700
      text-white
      px-5
      py-3
      rounded-lg
      "
    >
      📅 Schedule Post
    </button>
  );
}

export default ScheduleButton;