import Card from "../Card";
import CopyButton from "../buttons/CopyButton";
import RegenerateButton from "../buttons/RegenerateButton";

function TwitterCard({
  post,
  onChange,
  onRegenerate,
}) {
  return (
    <Card
      title={
        <div className="flex justify-between items-center">
          <span className="text-xl font-semibold">
            🐦 Twitter / X Post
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
        className="w-full h-48 border rounded-lg p-4 resize-none"
      />
    </Card>
  );
}

export default TwitterCard;