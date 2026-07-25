import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { rewritePost } from "../services/rewriteService";
import api from "../services/api";
import { saveDraft } from "../services/draftService";
import { getDashboard } from "../services/dashboardService";
import { optimizePlatform } from "../services/platformOptimizerService";
import Layout from "../components/Layout/Layout";

import HeroSection from "../components/home/HeroSection";
import WorkspaceStats from "../components/home/WorkspaceStats";
import QuickActions from "../components/home/QuickActions";
import RecentDraftsPreview from "../components/home/RecentDraftsPreview";

import ArticleCard from "../components/analysis/ArticleCard";
import SummaryCard from "../components/analysis/SummaryCard";
import KeyPointsCard from "../components/analysis/KeyPointsCard";
import AudienceCard from "../components/analysis/AudienceCard";
import LinkedInCard from "../components/analysis/LinkedInCard";
import TwitterCard from "../components/analysis/TwitterCard";
import LoadingSpinner from "../components/common/LoadingSpinner";

function Home() {

    const [url, setUrl] = useState("");

    const [loading, setLoading] = useState(false);

    const [result, setResult] = useState(null);

    const [editableAnalysis, setEditableAnalysis] = useState(null);

    const [saving, setSaving] = useState(false);

    const [saveMessage, setSaveMessage] = useState("");
    const [tone, setTone] = useState("Professional");
    const [rewriting, setRewriting] = useState(false);
    const [platform, setPlatform] = useState("linkedin");
    const [optimizing, setOptimizing] = useState(false);

    const [workspaceStats, setWorkspaceStats] = useState({
        drafts: 0,
        scheduled: 0,
        published: 0,
    });

    const [recentDrafts, setRecentDrafts] = useState([]);

    useEffect(() => {
        loadHomeData();
    }, []);

    const loadHomeData = async () => {

        try {

            const dashboard = await getDashboard();

            setWorkspaceStats(dashboard.stats);

            setRecentDrafts(
                dashboard.recent_drafts || []
            );

        } catch (err) {

            console.error("Home Dashboard Error:", err);

        }

    };

    const analyzeURL = async () => {

        if (!url.trim()) {

            toast.error("Please enter a URL.");

            return;

        }

        try {

            setLoading(true);

            const response = await api.post(
                "/api/analyze",
                {
                    url,
                }
            );

            setResult(response.data);

            setEditableAnalysis(
                response.data.analysis
            );

        } catch (error) {

            console.error(error);

            toast.error("Unable to analyze article.");

        } finally {

            setLoading(false);

        }

    };

    const regenerateSection = async (section) => {

        try {

            const response = await api.post(
                "/api/regenerate",
                {
                    section,
                    article: result.article,
                }
            );

            setEditableAnalysis({
                ...editableAnalysis,
                [section]: response.data.content,
            });

        } catch (err) {

            console.error(err);

        }

    };

    const updateAnalysisField = (
        field,
        value
    ) => {

        setEditableAnalysis((prev) => ({
            ...prev,
            [field]: value,
        }));

    };

    const handleRewrite = async () => {

    if (!editableAnalysis) return;

    try {

        setRewriting(true);

        // Rewrite LinkedIn post
        const linkedinResponse = await rewritePost(
            editableAnalysis.linkedin_post,
            tone
        );

        // Rewrite Twitter post
        const twitterResponse = await rewritePost(
            editableAnalysis.twitter_post,
            tone
        );

        setEditableAnalysis(prev => ({
            ...prev,
            linkedin_post: linkedinResponse.rewritten_content,
            twitter_post: twitterResponse.rewritten_content,
        }));

        toast.success("Posts rewritten successfully!");

    } catch (error) {

        console.error(error);

        toast.error("Failed to rewrite posts.");

    } finally {

        setRewriting(false);

    }

};


    const handleSaveDraft = async () => {

        if (!result || !editableAnalysis) return;

        try {

            setSaving(true);

            const payload = {

                url: result.article.url || url,

                title: result.article.title,

                summary: editableAnalysis.summary,

                key_points: Array.isArray(
                    editableAnalysis.key_points
                )
                    ? editableAnalysis.key_points.join("\n")
                    : editableAnalysis.key_points,

                audience:
                    editableAnalysis.target_audience,

                linkedin_post:
                    editableAnalysis.linkedin_post,

                twitter_post:
                    editableAnalysis.twitter_post,

            };

            await saveDraft(payload);

            toast.success(
                "Draft saved successfully!"
            );

            setSaveMessage(
                "✅ Draft saved successfully!"
            );

            setTimeout(() => {

                setSaveMessage("");

                loadHomeData();

            }, 1500);

        } catch (error) {

            console.error(error);

            toast.error(
                "Failed to save draft."
            );

            setSaveMessage(
                "❌ Failed to save draft."
            );

            setTimeout(() => {

                setSaveMessage("");

            }, 3000);

        } finally {

            setSaving(false);

        }

    };

    const handleOptimize = async () => {
        if (!editableAnalysis) return;

        try {
            setOptimizing(true);

            const content =
                editableAnalysis.linkedin_post ||
                editableAnalysis.summary ||
                editableAnalysis.target_audience ||
                result.article?.title ||
                url;

            const response = await optimizePlatform(
                content,
                platform
            );

            setEditableAnalysis((prev) => ({
                ...prev,
                linkedin_post:
                    response.optimized_content ||
                    prev?.linkedin_post ||
                    "",
            }));

            toast.success(`${platform} version generated`);
        } catch (error) {
            toast.error("Unable to optimize content");
            console.error(error);
        } finally {
            setOptimizing(false);
        }
    };

    return (
    <Layout>

        {/* Hero Section */}
        <HeroSection
            url={url}
            setUrl={setUrl}
            onAnalyze={analyzeURL}
            loading={loading}
        />

        {/* Workspace Overview */}
        <WorkspaceStats
            stats={workspaceStats}
        />

        {/* Quick Actions */}
        <QuickActions />

        {/* Recent Drafts */}
        <RecentDraftsPreview
            drafts={recentDrafts}
        />

        {/* Loading Spinner */}
        {loading && (
            <LoadingSpinner />
        )}

        {/* AI Analysis */}
        {result && editableAnalysis && (
            <>

                <ArticleCard
                    article={result.article}
                />

                <SummaryCard
                    summary={editableAnalysis.summary}
                    onChange={(value) =>
                        updateAnalysisField(
                            "summary",
                            value
                        )
                    }
                    onRegenerate={() =>
                        regenerateSection("summary")
                    }
                />

                <KeyPointsCard
                    points={editableAnalysis.key_points}
                    onChange={(value) =>
                        updateAnalysisField(
                            "key_points",
                            value
                        )
                    }
                    onRegenerate={() =>
                        regenerateSection("key_points")
                    }
                />

                <AudienceCard
                    audience={editableAnalysis.target_audience}
                    onChange={(value) =>
                        updateAnalysisField(
                            "target_audience",
                            value
                        )
                    }
                    onRegenerate={() =>
                        regenerateSection(
                            "target_audience"
                        )
                    }
                />

                <LinkedInCard
                    post={editableAnalysis.linkedin_post}
                    onChange={(value) =>
                        updateAnalysisField(
                            "linkedin_post",
                            value
                        )
                    }
                    onRegenerate={() =>
                        regenerateSection(
                            "linkedin_post"
                        )
                    }
                />

                <TwitterCard
    post={editableAnalysis.twitter_post}
    onChange={(value) =>
        updateAnalysisField(
            "twitter_post",
            value
        )
    }
    onRegenerate={() =>
        regenerateSection(
            "twitter_post"
        )
    }
/>

{/* AI Rewrite Section */}

<div className="mt-8 p-6 bg-white rounded-xl shadow">

    <h2 className="text-xl font-bold mb-4">
        🤖 AI Rewrite Assistant
    </h2>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

        <select
            value={tone}
            onChange={(e) =>
                setTone(e.target.value)
            }
            className="w-full border rounded-lg px-4 py-2"
        >
            <option>Professional</option>
            <option>Casual</option>
            <option>Marketing</option>
            <option>Friendly</option>
            <option>Short</option>
            <option>Detailed</option>
        </select>

        <select
            value={platform}
            onChange={(e) => setPlatform(e.target.value)}
            className="w-full border rounded-lg px-4 py-2"
        >
            <option value="linkedin">LinkedIn</option>
            <option value="twitter">Twitter (X)</option>
            <option value="instagram">Instagram</option>
            <option value="facebook">Facebook</option>
            <option value="threads">Threads</option>
        </select>

        <button
            type="button"
            onClick={handleRewrite}
            disabled={rewriting}
            className="w-full bg-purple-600 hover:bg-purple-700 text-white px-5 py-2 rounded-lg disabled:opacity-50"
        >
            {rewriting
                ? "Rewriting..."
                : "✨ Rewrite with AI"}
        </button>

    </div>
</div>

                {/* Save Draft */}
                <div className="mt-8 flex items-center gap-4">

                    <button
                        onClick={handleSaveDraft}
                        disabled={saving}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition disabled:opacity-50"
                    >
                        {saving
                            ? "Saving..."
                            : "💾 Save Draft"}
                    </button>

                    <button
    onClick={handleOptimize}
    disabled={optimizing}
    className="bg-indigo-600 text-white px-4 py-2 rounded-lg"
>
    {optimizing ? "Optimizing..." : "Optimize for Platform"}
</button>

                    {saveMessage && (
                        <span className="text-green-600 font-medium">
                            {saveMessage}
                        </span>
                    )}

                </div>

            </>
        )}

    </Layout>
);

}

export default Home;