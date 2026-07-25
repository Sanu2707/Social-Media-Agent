import api from "./api";

export async function getContentInsights(content) {
    const response = await api.post(
        "/api/content-insights",
        {
            content,
        }
    );

    return response.data;
}