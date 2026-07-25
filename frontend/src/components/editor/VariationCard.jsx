function VariationCard({
    variation,
    onUse,
}) {
    return (
        <div className="bg-white shadow rounded-xl p-5">
            <h3 className="text-lg font-bold mb-3">
                {variation.title}
            </h3>

            <p className="text-gray-700 whitespace-pre-wrap">
                {variation.content}
            </p>

            <button
                onClick={() => onUse(variation.content)}
                className="mt-5 bg-blue-600 text-white px-4 py-2 rounded-lg"
            >
                Use This Version
            </button>
        </div>
    );
}

export default VariationCard;