import { useState } from "react";

function AIAssistantPanel({
    tone,
    setTone,
    platform,
    setPlatform,
    language,
    setLanguage,
    onRewrite,
    onOptimize,
    onInsights,
    onQuality,
    onVariations,
    onTranslate,
    onImprove,
}) {
    const [selectedAction, setSelectedAction] = useState("rewrite");

    const handleRunAction = () => {
        switch (selectedAction) {
            case "optimize":
                onOptimize();
                break;
            case "insights":
                onInsights();
                break;
            case "quality":
                onQuality();
                break;
            case "variations":
                onVariations();
                break;
            case "translate":
                onTranslate();
                break;
            default:
                onRewrite();
                break;
        }
    };

    return (
        <div className="bg-white rounded-xl shadow-md p-6 border">
            <div className="mb-6 grid gap-4 lg:grid-cols-[1fr_auto] lg:items-center">
                <div>
                    <h2 className="text-2xl font-bold text-slate-900">
                        🤖 AI Assistant
                    </h2>
                    <p className="mt-2 text-sm text-gray-600">
                        Pick tone, platform, and language, then choose the AI action.
                    </p>
                </div>
                <div className="grid gap-3 sm:grid-cols-3">
                    <select
                        value={tone}
                        onChange={(e) => setTone(e.target.value)}
                        className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-slate-700 focus:border-blue-500 focus:outline-none"
                    >
                        <option>Professional</option>
                        <option>Casual</option>
                        <option>Friendly</option>
                        <option>Marketing</option>
                        <option>Short</option>
                        <option>Detailed</option>
                    </select>
                    <select
                        value={platform}
                        onChange={(e) => setPlatform(e.target.value)}
                        className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-slate-700 focus:border-blue-500 focus:outline-none"
                    >
                        <option value="linkedin">LinkedIn</option>
                        <option value="twitter">Twitter (X)</option>
                        <option value="instagram">Instagram</option>
                        <option value="facebook">Facebook</option>
                        <option value="threads">Threads</option>
                    </select>
                    <select
                        value={language}
                        onChange={(e) => setLanguage(e.target.value)}
                        className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-slate-700 focus:border-blue-500 focus:outline-none"
                    >
                        <option>English</option>
                        <option>Hindi</option>
                        <option>Marathi</option>
                        <option>Spanish</option>
                        <option>French</option>
                    </select>
                </div>
            </div>

            <div className="grid gap-5 lg:grid-cols-2">
                <div className="rounded-xl border border-gray-200 bg-slate-50 p-5">
                    <label className="block text-sm font-semibold text-slate-800">
                        Action
                    </label>
                    <select
                        value={selectedAction}
                        onChange={(e) => setSelectedAction(e.target.value)}
                        className="mt-3 w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-slate-700 focus:border-blue-500 focus:outline-none"
                    >
                        <option value="rewrite">Rewrite</option>
                        <option value="optimize">Optimize</option>
                        <option value="insights">Insights</option>
                        <option value="quality">Quality</option>
                        <option value="variations">Variations</option>
                        <option value="translate">Translate</option>
                    </select>
                    <button
                        type="button"
                        onClick={handleRunAction}
                        className="mt-4 w-full rounded-lg bg-blue-600 px-4 py-3 text-white hover:bg-blue-700"
                    >
                        Run selected action
                    </button>
                </div>

                <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
                    <p className="text-sm uppercase tracking-[0.2em] text-gray-500">
                        Improve faster
                    </p>
                    <h3 className="mt-4 text-xl font-semibold text-slate-900">
                        🚀 Improve My Post
                    </h3>
                    <p className="mt-3 text-sm text-gray-600">
                        Automatically rewrite and optimize your draft with one click.
                    </p>
                    <button
                        type="button"
                        onClick={onImprove}
                        className="mt-6 w-full rounded-lg bg-green-600 px-4 py-3 text-white hover:bg-green-700"
                    >
                        Improve My Post
                    </button>
                </div>
            </div>
        </div>
    );
}

export default AIAssistantPanel;
