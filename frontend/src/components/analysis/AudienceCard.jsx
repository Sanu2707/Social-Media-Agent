import Card from "../Card";
import RegenerateButton from "../buttons/RegenerateButton";

function AudienceCard({
  audience,
  onChange,
  onRegenerate,
}) {
  return (
    <Card
      title={
        <div className="flex justify-between items-center">
          <span>👥 Target Audience</span>

          <RegenerateButton
            onClick={onRegenerate}
          />
        </div>
      }
    >
      <textarea
        value={audience}
        onChange={(e) =>
          onChange(e.target.value)
        }
        className="w-full h-28 border rounded-lg p-4 resize-none"
      />
    </Card>
  );
}

export default AudienceCard;