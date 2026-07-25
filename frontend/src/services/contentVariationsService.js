import api from "./api";

export async function generateVariations(content) {

    const response = await api.post(
        "/api/content-variations",
        {
            content,
        }
    );

    return response.data;
}