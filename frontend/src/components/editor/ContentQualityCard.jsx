function Score({ label, value }) {
    return (
        <div className="mb-3">
            <div className="flex justify-between">
                <span>{label}</span>
                <span>{value}/100</span>
            </div>

            <div className="w-full bg-gray-200 rounded-full h-2 mt-1">
                <div
                    className="bg-green-600 h-2 rounded-full"
                    style={{ width: `${value}%` }}
                />
            </div>
        </div>
    );
}

function ContentQualityCard({ quality }) {
    if (!quality) return null;

    return (
        <div className="bg-white shadow rounded-xl p-5 mt-6">
            <h2 className="text-xl font-bold mb-4">
                AI Quality Analysis
            </h2>

            <Score
                label="Overall"
                value={quality.overall_score}
            />

            <Score
                label="Readability"
                value={quality.readability_score}
            />

            <Score
                label="Grammar"
                value={quality.grammar_score}
            />

            <Score
                label="Engagement"
                value={quality.engagement_score}
            />

            <Score
                label="Platform Fit"
                value={quality.platform_score}
            />

            <p className="mt-4">
                <strong>Sentiment:</strong>{" "}
                {quality.sentiment}
            </p>

            <p>
                <strong>CTA:</strong>{" "}
                {quality.has_call_to_action ? "Yes" : "No"}
            </p>

            <div className="mt-5">
                <h3 className="font-semibold">
                    Strengths
                </h3>

                <ul className="list-disc ml-5 mt-2">
                    {quality.strengths.map((item) => (
                        <li key={item}>{item}</li>
                    ))}
                </ul>
            </div>

            <div className="mt-5">
                <h3 className="font-semibold">
                    Improvements
                </h3>

                <ul className="list-disc ml-5 mt-2">
                    {quality.improvements.map((item) => (
                        <li key={item}>{item}</li>
                    ))}
                </ul>
            </div>
        </div>
    );
}

export default ContentQualityCard;