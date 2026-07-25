import api from "./api";

export async function rewritePost(content, tone) {

    const response = await api.post("/api/rewrite", {
        content,
        tone,
    });

    return response.data;
}