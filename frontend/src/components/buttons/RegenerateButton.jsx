function RegenerateButton({ onClick, loading }) {

    return (

        <button

            onClick={onClick}

            disabled={loading}

            className="px-3 py-2 rounded-lg bg-green-600 text-white"

        >

            {loading ? "..." : "🔄 Regenerate"}

        </button>

    );

}

export default RegenerateButton;