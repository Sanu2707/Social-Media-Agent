import DraftCard from "./DraftCard";

function DraftList({ drafts, onOpen, onDelete }) {
  if (drafts.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500">
        No drafts found.
      </div>
    );
  }

  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {drafts.map((draft) => (
        <DraftCard
          key={draft.id}
          draft={draft}
          onOpen={onOpen}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}

export default DraftList;