import api from "./api";

export async function optimizePlatform(content, platform) {
    const response = await api.post("/api/platform-optimize", {
        content,
        platform,
    });

    return response.data;
}