import { backendUrl } from "../constants/backendUrls";

export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
  ) {
    super(message);
  }
}
export async function apiRequest<T>(
  path: string,
  options: RequestInit = {},
  timeout = 10000,
): Promise<T> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeout);

  let response: Response;
  try {
    response = await fetch(`${backendUrl}${path}`, {
      ...options,
      headers: { "Content-Type": "application/json" },
      signal: controller.signal,
    });
  } catch (error) {
    throw new ApiError(`Network error: ${error}`, 0);
  } finally {
    clearTimeout(timer);
  }

  const text = await response.text();
  let data: any = null;
  try {
    data = text ? JSON.parse(text) : null;
  } catch (error) {
    throw new ApiError(`Failed to parse JSON: ${error}`, response.status);
  }
  
  if (!response.ok) {
    if (__DEV__)
      console.error(
        `API request failed: ${response.status} ${response.statusText}`,
        data,
      );
    const message =
      response.status >= 500 ? "Server error" : data?.error || "Unknown error";
    throw new ApiError(message, response.status);
  }

  return data as T;
}
