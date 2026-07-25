import PublicationCard from "./PublicationCard";

function PublicationTimeline({
  publications,
}) {
  if (!publications.length) {
    return (
      <div className="text-center text-gray-500 py-8">
        No publications yet.
      </div>
    );
  }

  return (
    <div className="space-y-4">

      {publications.map((publication) => (
        <PublicationCard
          key={publication.id}
          publication={publication}
        />
      ))}

    </div>
  );
}

export default PublicationTimeline;