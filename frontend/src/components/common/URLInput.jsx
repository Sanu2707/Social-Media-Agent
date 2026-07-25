function URLInput({ url, setUrl, onAnalyze, loading }) {
  return (
    <div className="flex gap-4 mb-8">

      <input
        className="flex-1 rounded-xl border border-gray-300 px-4 py-3 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        placeholder="Paste article URL..."
        value={url}
        onChange={(e) => setUrl(e.target.value)}
      />

      <button
        onClick={onAnalyze}
        disabled={loading}
        className="rounded-xl bg-blue-600 text-white px-6 py-3 hover:bg-blue-700 disabled:opacity-50"
      >
        {loading ? "Analyzing..." : "Analyze"}
      </button>

    </div>
  );
}

export default URLInput;