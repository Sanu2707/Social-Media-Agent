<button
  onClick={handleSaveDraft}
  disabled={saving}
  className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg disabled:opacity-50"
>
  {saving ? "Saving..." : "💾 Save Draft"}
</button>

{saveMessage && (
  <p className="mt-3 text-green-600 font-medium">
    {saveMessage}
  </p>
)}