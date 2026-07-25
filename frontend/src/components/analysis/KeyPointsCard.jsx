import Card from "../Card";
import RegenerateButton from "../buttons/RegenerateButton";

function KeyPointsCard({
  points,
  onChange,
  onRegenerate,
}) {
  const updatePoint = (index, value) => {
    const updated = [...points];

    updated[index] = value;

    onChange(updated);
  };

  return (
    <Card
      title={
        <div className="flex justify-between items-center">
          <span>🎯 Key Points</span>

          <RegenerateButton
            onClick={onRegenerate}
          />
        </div>
      }
    >
      {points.map((point, index) => (
        <textarea
          key={index}
          value={point}
          onChange={(e) =>
            updatePoint(index, e.target.value)
          }
          className="w-full border rounded-lg p-3 mb-3"
        />
      ))}
    </Card>
  );
}

export default KeyPointsCard;