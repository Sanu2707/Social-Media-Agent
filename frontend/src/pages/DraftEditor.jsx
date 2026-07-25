import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { createSchedule } from "../services/scheduleService";
import Layout from "../components/layout/Layout";
import VariationCard from "../components/editor/VariationCard";
import AIAssistantPanel from "../components/editor/AIAssistantPanel";
import { generateVariations } from "../services/contentVariationsService";
import ScheduleButton from "../components/scheduling/ScheduleButton";
import ScheduleModal from "../components/scheduling/ScheduleModal";
import toast from "react-hot-toast";
import { getContentInsights } from "../services/contentInsightsService";
import { analyzeContentQuality } from "../services/contentQualityService";
import {
  getDraft,
  updateDraft,
} from "../services/draftService";
import {
  publishDraft,
  getPublicationHistory,
} from "../services/publishService";
import { rewritePost } from "../services/rewriteService";
import { optimizePlatform } from "../services/platformOptimizerService";

import PublishButton from "../components/publishing/PublishButton";
import PublicationTimeline from "../components/publishing/PublicationTimeline";

function DraftEditor() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [variations, setVariations] = useState([]);
  const [loadingVariations, setLoadingVariations] = useState(false);
  
  const [platform, setPlatform] = useState("linkedin");
  const [optimizing, setOptimizing] = useState(false);

  const [insights, setInsights] = useState(null);
  const [loadingInsights, setLoadingInsights] = useState(false);

  const [quality, setQuality] = useState(null);
  const [qualityLoading, setQualityLoading] = useState(false);

  

  const [draft, setDraft] = useState(null);
  const [editableAnalysis, setEditableAnalysis] = useState(null);
  const [tone, setTone] = useState("Professional");
  const [language, setLanguage] = useState("English");
  const [rewriting, setRewriting] = useState(false);

  const [saving, setSaving] = useState(false);

  const [publishing, setPublishing] = useState(false);

  const [publishMessage, setPublishMessage] = useState("");

  const [publications, setPublications] = useState([]);

  const [showScheduleModal,
setShowScheduleModal] =
useState(false);

  useEffect(() => {
    loadDraft();
  }, []);

  const loadDraft = async () => {
    try {
      const data = await getDraft(id);

      setDraft(data);
      setEditableAnalysis({
        title: data?.title || "",
        summary: data?.summary || "",
        key_points: data?.key_points || "",
        audience: data?.audience || "",
        linkedin_post: data?.linkedin_post || "",
        twitter_post: data?.twitter_post || "",
      });

      const history = await getPublicationHistory(id);

      setPublications(history);

    } catch (err) {
      console.error(err);

      toast.error("Unable to load draft.");
    }
  };

  const loadPublicationHistory = async () => {
    try {
      const history = await getPublicationHistory(id);

      setPublications(history);

    } catch (err) {
      console.error(err);
    }
  };

  const updateField = (field, value) => {
    setDraft((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const getAnalysisPayload = () => {
    if (editableAnalysis) {
      return editableAnalysis;
    }

    return {
      title: draft?.title || "",
      summary: draft?.summary || "",
      key_points: draft?.key_points || "",
      audience: draft?.audience || "",
      linkedin_post: draft?.linkedin_post || "",
      twitter_post: draft?.twitter_post || "",
    };
  };

  const getAnalysisText = () => {
    const analysis = getAnalysisPayload();

    return (
      analysis.linkedin_post ||
      analysis.twitter_post ||
      analysis.summary ||
      analysis.title ||
      draft?.title ||
      ""
    );
  };

  const saveChanges = async () => {
    try {
      setSaving(true);

      await updateDraft(id, draft);

      toast.success("Draft updated successfully!");

    } catch (err) {
      console.error(err);

      toast.error("Unable to update draft.");

    } finally {
      setSaving(false);
    }
  };

  const handlePublish = async (platform) => {
    try {
      setPublishing(true);

      const result = await publishDraft(
        draft.id,
        platform
      );

      await loadPublicationHistory();

      setPublishMessage(
        `✅ Successfully published to ${result.platform}`
      );

    } catch (err) {
      console.error(err);

      setPublishMessage(
        "❌ Publishing failed."
      );

    } finally {
      setPublishing(false);
    }
  };

  if (!draft) {
    return (
      <Layout>
        <div className="space-y-4 rounded-xl border bg-white p-6 shadow-sm">
          <div className="h-8 w-40 animate-pulse rounded bg-gray-200" />
          <div className="h-24 animate-pulse rounded bg-gray-200" />
          <div className="h-24 animate-pulse rounded bg-gray-200" />
        </div>
      </Layout>
    );
  }

  const handleSchedule =
async (scheduleData) => {

    try {

        await createSchedule(
            scheduleData
        );

        toast.success("Post scheduled successfully!");
           
        setShowScheduleModal(false);

    }

    catch (err) {

        console.error(err);

        toast.error("Unable to schedule.");

    }

};

const handleGenerateInsights = async () => {
    try {
        setLoadingInsights(true);

        const content = getAnalysisText();
        const response = await getContentInsights(content);

        setInsights(response);

        toast.success("Content insights generated");
    } catch (error) {
        toast.error("Unable to generate insights");
        console.error(error);
    } finally {
        setLoadingInsights(false);
    }
};

const handleAnalyzeQuality = async () => {
    try {
        setQualityLoading(true);

        const content = getAnalysisText();
        const result = await analyzeContentQuality(
            content,
            platform
        );

        setQuality(result);

        toast.success("Quality analysis completed");
    } catch (error) {
        toast.error("Unable to analyze content");
        console.error(error);
    } finally {
        setQualityLoading(false);
    }
};

const handleGenerateVariations = async () => {
    try {
        setLoadingVariations(true);

        const content = getAnalysisText();
        const response = await generateVariations(content);

        setVariations(response.variations);

        toast.success("Content variations generated");
    } catch (error) {
        toast.error("Unable to generate variations");
        console.error(error);
    } finally {
        setLoadingVariations(false);
    }
};

const handleRewrite = async () => {
    try {
        setRewriting(true);

        const analysis = getAnalysisPayload();
        const linkedinResponse = await rewritePost(
            analysis.linkedin_post || analysis.summary || draft.title,
            tone
        );
        const twitterResponse = await rewritePost(
            analysis.twitter_post || analysis.summary || draft.title,
            tone
        );

        const updatedAnalysis = {
            ...analysis,
            linkedin_post:
                linkedinResponse.rewritten_content || linkedinResponse.content || analysis.linkedin_post,
            twitter_post:
                twitterResponse.rewritten_content || twitterResponse.content || analysis.twitter_post,
        };

        setEditableAnalysis(updatedAnalysis);
        setDraft((prev) =>
            prev
                ? {
                    ...prev,
                    linkedin_post: updatedAnalysis.linkedin_post,
                    twitter_post: updatedAnalysis.twitter_post,
                  }
                : prev
        );

        toast.success("Posts rewritten successfully!");
    } catch (error) {
        toast.error("Unable to rewrite post.");
        console.error(error);
    } finally {
        setRewriting(false);
    }
};

const handleOptimize = async () => {
    try {
        setRewriting(true);

        const analysis = getAnalysisPayload();
        const optimized = await optimizePlatform(
            analysis.linkedin_post || analysis.summary || draft.title,
            platform
        );

        const updatedAnalysis = {
            ...analysis,
            linkedin_post:
                optimized.optimized_content || optimized.content || analysis.linkedin_post,
        };

        setEditableAnalysis(updatedAnalysis);
        setDraft((prev) =>
            prev
                ? {
                    ...prev,
                    linkedin_post: updatedAnalysis.linkedin_post,
                  }
                : prev
        );

        toast.success("Post optimized successfully!");
    } catch (error) {
        toast.error("Unable to optimize post.");
        console.error(error);
    } finally {
        setRewriting(false);
    }
};

const handleTranslate = async () => {
    toast.success("Translation support is ready to be added.");
};

const handleImprovePost = async () => {
    try {
        setRewriting(true);

        const analysis = getAnalysisPayload();
        const rewritten = await rewritePost(
            analysis.linkedin_post || analysis.summary || draft.title,
            tone
        );
        const optimized = await optimizePlatform(
            rewritten.rewritten_content || rewritten.content || analysis.linkedin_post || analysis.summary || draft.title,
            platform
        );

        const improvedAnalysis = {
            ...analysis,
            linkedin_post:
                optimized.optimized_content || optimized.content || rewritten.rewritten_content || rewritten.content || analysis.linkedin_post,
        };

        setEditableAnalysis(improvedAnalysis);
        setDraft((prev) =>
            prev
                ? {
                    ...prev,
                    linkedin_post: improvedAnalysis.linkedin_post,
                  }
                : prev
        );

        const insights = await getContentInsights(improvedAnalysis);
        setInsights(insights);

        const quality = await analyzeContentQuality(improvedAnalysis, platform);
        setQuality(quality);

        toast.success("Your post has been improved!");
    } catch (error) {
        toast.error("Unable to improve post.");
        console.error(error);
    } finally {
        setRewriting(false);
    }
};

  return (
    <Layout>
      <button
        onClick={() => navigate("/drafts")}
        className="mb-6 text-blue-600 hover:underline"
      >
        ← Back to Drafts
      </button>

      <h1 className="text-3xl font-bold mb-8">
        Edit Draft
      </h1>

      <div className="space-y-6">

        <div>
          <label className="font-semibold">
            Title
          </label>

          <input
            className="w-full border rounded-lg p-3"
            value={draft.title}
            onChange={(e) =>
              updateField("title", e.target.value)
            }
          />
        </div>

        <div>
          <label className="font-semibold">
            Summary
          </label>

          <textarea
            rows={5}
            className="w-full border rounded-lg p-3"
            value={draft.summary || ""}
            onChange={(e) =>
              updateField("summary", e.target.value)
            }
          />
        </div>

        <div>
          <label className="font-semibold">
            Key Points
          </label>

          <textarea
            rows={5}
            className="w-full border rounded-lg p-3"
            value={draft.key_points || ""}
            onChange={(e) =>
              updateField("key_points", e.target.value)
            }
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
  <div className="rounded-xl border bg-white p-5 shadow-sm">
    <h3 className="font-semibold">Draft status</h3>
    <p className="mt-2 text-sm text-gray-600">
      Keep this draft polished and ready for publication.
    </p>
  </div>

  <div className="rounded-xl border bg-white p-5 shadow-sm">
    <h3 className="font-semibold">Quick actions</h3>
    <p className="mt-2 text-sm text-gray-600">
      Use the AI assistant to rewrite, optimize, and review this content.
    </p>
  </div>
</div>

<AIAssistantPanel
    tone={tone}
    setTone={setTone}
    platform={platform}
    setPlatform={setPlatform}
    language={language}
    setLanguage={setLanguage}
    onRewrite={handleRewrite}
    onOptimize={handleOptimize}
    onInsights={handleGenerateInsights}
    onQuality={handleAnalyzeQuality}
    onVariations={handleGenerateVariations}
    onTranslate={handleTranslate}
    onImprove={handleImprovePost}
/>

        <div>
          <label className="font-semibold">
            Audience
          </label>

          <input
            className="w-full border rounded-lg p-3"
            value={draft.audience || ""}
            onChange={(e) =>
              updateField("audience", e.target.value)
            }
          />
        </div>

        <div>
          <label className="font-semibold">
            LinkedIn Post
          </label>

          <textarea
            rows={8}
            className="w-full border rounded-lg p-3"
            value={draft.linkedin_post || ""}
            onChange={(e) =>
              updateField("linkedin_post", e.target.value)
            }
          />
        </div>

        <div>
          <label className="font-semibold">
            Twitter Post
          </label>

          <textarea
            rows={5}
            className="w-full border rounded-lg p-3"
            value={draft.twitter_post || ""}
            onChange={(e) =>
              updateField("twitter_post", e.target.value)
            }
          />
        </div>

        <div className="flex flex-wrap gap-3 mt-4">
          <button
            type="button"
            onClick={handleGenerateInsights}
            disabled={loadingInsights}
            className="bg-purple-600 text-white px-4 py-2 rounded-lg"
          >
            {loadingInsights
              ? "Analyzing..."
              : "Generate Insights"}
          </button>

          <button
            type="button"
            onClick={handleGenerateVariations}
            disabled={loadingVariations}
            className="bg-orange-600 text-white px-4 py-2 rounded-lg"
          >
            {loadingVariations
              ? "Generating..."
              : "Generate Variations"}
          </button>

          <button
            type="button"
            onClick={saveChanges}
            disabled={saving}
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg"
          >
            {saving ? "Saving..." : "Save Changes"}
          </button>

          <button
            type="button"
            onClick={handleAnalyzeQuality}
            disabled={qualityLoading}
            className="bg-green-600 text-white px-4 py-2 rounded-lg"
          >
            {qualityLoading
              ? "Analyzing..."
              : "Analyze Quality"}
          </button>
        </div>

        <div className="mt-8 flex gap-4">

          <PublishButton
            platform="LinkedIn"
            loading={publishing}
            onClick={() =>
              handlePublish("linkedin")
            }
          />

          <PublishButton
            platform="Twitter"
            loading={publishing}
            onClick={() =>
              handlePublish("twitter")
            }
          />

          <ScheduleButton
    onClick={() =>
        setShowScheduleModal(true)
    }
/>

        </div>

        {publishMessage && (
          <div className="mt-4 text-green-600 font-semibold">
            {publishMessage}
          </div>
        )}

        {variations.length > 0 && (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
        {variations.map((variation) => (
            <VariationCard
                key={variation.title}
                variation={variation}
                onUse={(content) =>
                    setEditableAnalysis(content)
                }
            />
        ))}
    </div>
)}

        {insights && (
    <div className="bg-white shadow rounded-xl p-5 mt-6">
        <h2 className="text-xl font-bold mb-4">
            AI Content Insights
        </h2>

        <div className="mb-4">
            <strong>Engagement Score:</strong>{" "}
            {insights.engagement_score}/100
        </div>

        <div className="mb-4">
            <strong>Hashtags:</strong>

            <div className="flex flex-wrap gap-2 mt-2">
                {insights.hashtags.map((tag) => (
                    <span
                        key={tag}
                        className="bg-blue-100 text-blue-700 px-2 py-1 rounded-full text-sm"
                    >
                        {tag}
                    </span>
                ))}
            </div>
        </div>

        <div className="mb-4">
            <strong>Suggested Emojis:</strong>

            <div className="text-2xl mt-2">
                {insights.emojis.join(" ")}
            </div>
        </div>

        <div>
            <strong>Suggestion:</strong>

            <p className="mt-2 text-gray-700">
                {insights.suggestion}
            </p>
        </div>
    </div>
)}

        <div className="mt-10">

          <h2 className="text-2xl font-bold mb-6">
            Publication History
          </h2>

          <PublicationTimeline
            publications={publications}
          />

        </div>
        {
showScheduleModal && (

<ScheduleModal

draftId={draft.id}

onSchedule={handleSchedule}

onClose={() =>
setShowScheduleModal(false)
}

/>

)}

      </div>
    </Layout>
  );
}

export default DraftEditor;