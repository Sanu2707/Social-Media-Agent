import Card from "../Card";
import RegenerateButton from "../buttons/RegenerateButton";

function SummaryCard({
  summary,
  onChange,
  onRegenerate,
}) {
  return (
    <Card
      title={
        <div className="flex justify-between items-center">
          <span>📝 Summary</span>

          <RegenerateButton
            onClick={onRegenerate}
          />
        </div>
      }
    >
      <textarea
        value={summary}
        onChange={(e) =>
          onChange(e.target.value)
        }
        className="w-full h-40 border rounded-lg p-4 resize-none"
      />
    </Card>
  );
}

export default SummaryCard;