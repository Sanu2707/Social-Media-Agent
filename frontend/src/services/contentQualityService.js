import api from "./api";

export async function analyzeContentQuality(
    content,
    platform
) {
    const response = await api.post(
        "/api/content-quality",
        {
            content,
            platform,
        }
    );

    return response.data;
}