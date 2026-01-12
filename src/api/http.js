const API_BASE_URL = process.env.REACT_APP_API_URL || "http://localhost:5000/api";

export async function request(path, options = {}) {
  const url = `${API_BASE_URL}${path}`;

  const headers = { ...(options.headers || {}) };

  const hasBody = options.body !== undefined;
  const config = {
    method: options.method || "GET",
    headers
  };

  if (hasBody) {
    headers["Content-Type"] = "application/json";
    config.body = JSON.stringify(options.body);
  }

  const res = await fetch(url, config);

  const contentType = res.headers.get("content-type") || "";
  const data = contentType.includes("application/json") ? await res.json() : await res.text();

  if (!res.ok) {
    const message = (data && data.message) || `Request failed (${res.status})`;
    throw new Error(message);
  }

  return data;
}
