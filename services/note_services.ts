import { backendUrl } from "@/constants/backendUrls";
import { apiRequest } from "./api";

const MAX_NOTE_LENGTH = 5000;

export const addNote = async (note: string) => {
  const trimmed = note.trim();
  if (!trimmed) throw new Error("Note cannot be empty.");
  if (trimmed.length > MAX_NOTE_LENGTH)
    throw new Error(`Note cannot exceed ${MAX_NOTE_LENGTH} characters.`);

  console.log("Adding note:", trimmed);
  try {
    const data = await apiRequest<{ note: string }>("api/note/add", {
      method: "POST",
      body: JSON.stringify({ note: trimmed }),
    });
    return data;
  } catch (error) {
    console.error("Error adding note:", error);
  }
};
