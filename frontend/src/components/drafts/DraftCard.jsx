function DraftCard({ draft, onOpen, onDelete }) {
  return (
    <div className="bg-white rounded-xl shadow-md p-6 border hover:shadow-lg transition">
      <h2 className="text-xl font-bold mb-2">
        {draft.title}
      </h2>

      <p className="text-gray-600 line-clamp-3 mb-4">
        {draft.summary}
      </p>

      <div className="text-sm text-gray-500 mb-4">
        Audience: {draft.audience || "Not specified"}
      </div>

      <div className="flex justify-between items-center">
        <button
          onClick={() => onOpen(draft.id)}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Open/Edit
        </button>

        <button
          onClick={() => onDelete(draft.id)}
          className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default DraftCard;