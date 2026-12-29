const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://127.0.0.1:8000/api/v1";

export type User = { id: number; full_name: string; email: string; role: "admin" | "sales" | "reviewer"; is_active: boolean };
export type Company = { id: number; name: string; industry?: string | null; email?: string | null };
export type Lead = { id: number; title: string; original_inquiry: string; company_id: number; owner_id?: number | null; stage: string };
export type Contact = { id: number; full_name: string; email?: string | null; phone?: string | null; job_title?: string | null; company_id: number };
export type AuthResponse = { access_token: string; token_type: string; user: User };

async function request<T>(path: string, init: RequestInit = {}, token?: string): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...init,
    headers: { "Content-Type": "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}), ...(init.headers ?? {}) },
  });
  if (!response.ok) {
    const body = await response.json().catch(() => null);
    throw new Error(body?.detail ?? `Request failed with status ${response.status}`);
  }
  return response.json() as Promise<T>;
}

export type InteractionInput = { company_id: number; contact_id: number; lead_id?: number | null; interaction_type: string; notes: string };
export type Interaction = InteractionInput & { id: number; occurred_at: string };

export const api = {
  updateStage: (token: string, id: number, stage: string) =>
    request<Lead>("/leads/" + id + "/stage", { method: "PATCH", body: JSON.stringify({ stage }) }, token),
  history: (token: string, id: number) => request<Interaction[]>("/interactions?contact_id=" + id, {}, token),
  logInteraction: (token: string, payload: InteractionInput) => request<Interaction>("/interactions", { method: "POST", body: JSON.stringify(payload) }, token),
  login: (email: string, password: string) => request<AuthResponse>("/auth/login", { method: "POST", body: JSON.stringify({ email, password }) }),
  register: (fullName: string, email: string, password: string) => request<User>("/auth/register", { method: "POST", body: JSON.stringify({ full_name: fullName, email, password }) }),
  me: (token: string) => request<User>("/auth/me", {}, token),
  companies: (token: string) => request<Company[]>("/companies", {}, token),
  createCompany: (token: string, payload: { name: string; industry?: string }) => request<Company>("/companies", { method: "POST", body: JSON.stringify(payload) }, token),
  leads: (token: string) => request<Lead[]>("/leads", {}, token),
  createLead: (token: string, payload: { title: string; original_inquiry: string; company_id: number }) => request<Lead>("/leads", { method: "POST", body: JSON.stringify(payload) }, token),
  contacts: (token: string) => request<Contact[]>("/contacts", {}, token),
  createContact: (token: string, payload: { full_name: string; email?: string; phone?: string; job_title?: string; company_id: number }) => request<Contact>("/contacts", { method: "POST", body: JSON.stringify(payload) }, token),
};
