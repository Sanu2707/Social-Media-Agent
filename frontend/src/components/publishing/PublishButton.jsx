function PublishButton({
  platform,
  onClick,
  loading,
}) {
  return (
    <button
      onClick={onClick}
      disabled={loading}
      className="
      bg-green-600
      hover:bg-green-700
      text-white
      px-5
      py-3
      rounded-lg
      disabled:opacity-50
      "
    >
      {loading
        ? "Publishing..."
        : `Publish to ${platform}`}
    </button>
  );
}

export default PublishButton;