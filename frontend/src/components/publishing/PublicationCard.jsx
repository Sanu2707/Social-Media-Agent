import StatusBadge from "./StatusBadge";

function PublicationCard({ publication }) {
  return (
    <div className="bg-white rounded-lg shadow p-5 border">

      <div className="flex justify-between items-center mb-4">

        <h3 className="font-bold text-lg capitalize">
          {publication.platform}
        </h3>

        <StatusBadge
          status={publication.status}
        />

      </div>

      <p className="text-gray-600">
        Platform Post ID
      </p>

      <p className="font-mono text-sm mb-4">
        {publication.platform_post_id}
      </p>

      <p className="text-gray-500 text-sm">
        Published:
      </p>

      <p>
        {publication.published_at
          ? new Date(
              publication.published_at
            ).toLocaleString()
          : "-"}
      </p>

    </div>
  );
}

export default PublicationCard;