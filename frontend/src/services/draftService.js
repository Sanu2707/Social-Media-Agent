import api from "./api";

const API_BASE = "/api/drafts";

export const saveDraft = async (draft) => {
  const response = await api.post(API_BASE, draft);
  return response.data;
};

export const getDrafts = async () => {
  const response = await api.get(API_BASE);
  return response.data;
};

export const getDraft = async (id) => {
  const response = await api.get(`${API_BASE}/${id}`);
  return response.data;
};

export const updateDraft = async (id, draft) => {
  const response = await api.put(`${API_BASE}/${id}`, draft);
  return response.data;
};

export const deleteDraft = async (id) => {
  const response = await api.delete(`${API_BASE}/${id}`);
  return response.data;
};