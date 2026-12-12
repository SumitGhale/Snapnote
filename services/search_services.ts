import { apiRequest } from "./api";

const MAX_NOTE_LENGTH = 1000; 

export const searchNotes = async (query: string) => {
    // query validation
    const trimmed = query.trim();
    if (!trimmed) throw new Error("Search query cannot be empty.");
    if (trimmed.length > MAX_NOTE_LENGTH) throw new Error(`Search query cannot exceed ${MAX_NOTE_LENGTH} characters.`);

    // backend call
    try {
        const data = await apiRequest <{results: string[]}> ("api/search?q=" + encodeURIComponent(trimmed),{
            method: "GET"
        })
        console.log("Search results:", data);
        return data;
    } catch (error) {
        console.error("Error searching notes:", error);
    }

}