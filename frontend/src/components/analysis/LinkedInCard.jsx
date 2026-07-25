import Card from "../Card";
import CopyButton from "../buttons/CopyButton";
import RegenerateButton from "../buttons/RegenerateButton";

function LinkedInCard({
  post,
  onChange,
  onRegenerate,
}) {
  return (
    <Card
      title={
        <div className="flex justify-between items-center">
          <span className="text-xl font-semibold">
            💼 LinkedIn Post
          </span>

          <div className="flex gap-2">
            <CopyButton text={post} />

            <RegenerateButton
              onClick={onRegenerate}
            />
          </div>
        </div>
      }
    >
      <textarea
        value={post}
        onChange={(e) =>
          onChange(e.target.value)
        }
        className="w-full h-72 border rounded-lg p-4 resize-none"
      />
    </Card>
  );
}

export default LinkedInCard;