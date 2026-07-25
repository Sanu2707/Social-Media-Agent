import URLInput from "../common/URLInput";

function HeroSection({
    url,
    setUrl,
    onAnalyze,
    loading,
}) {
    return (
        <div className="bg-white rounded-2xl shadow-md p-8 mb-8">

            <h1 className="text-4xl font-bold">
                Welcome back 👋
            </h1>

            <p className="text-gray-600 mt-3 mb-8">
                Generate engaging AI-powered social media content
                from any article in seconds.
            </p>

            <URLInput
                url={url}
                setUrl={setUrl}
                onAnalyze={onAnalyze}
                loading={loading}
            />

        </div>
    );
}

export default HeroSection;