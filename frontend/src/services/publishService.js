import api from "./api";

export const publishDraft = async (draftId, platform) => {
  const response = await api.post("/api/publish", {
    draft_id: draftId,
    platform,
  });

  return response.data;
};

export const getPublicationHistory = async (draftId) => {
  const response = await api.get(`/api/publish/${draftId}`);
  return response.data;
};