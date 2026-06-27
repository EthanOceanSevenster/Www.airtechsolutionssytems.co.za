// Client for the AirTech Spring Boot backend.
// Base URL comes from NEXT_PUBLIC_API_BASE_URL (see .env.local).

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8081";

export interface QuoteRequest {
  name: string;
  phone: string;
  email: string;
  service: string;
  propertyType: string;
  message: string;
}

export interface QuoteResponse {
  id: number;
  status: string;
  message: string;
}

export async function submitQuote(
  data: QuoteRequest
): Promise<QuoteResponse> {
  const res = await fetch(`${API_BASE_URL}/api/quote`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    let detail = `Request failed (${res.status})`;
    try {
      const body = await res.json();
      // Spring validation errors come back under various shapes; surface what we can.
      detail =
        body.message ||
        (body.errors && body.errors[0]?.defaultMessage) ||
        detail;
    } catch {
      /* keep default detail */
    }
    throw new Error(detail);
  }

  return res.json();
}
