

const BASE_URL =
  'https://api.shuddhik.com'
  // 'http://localhost:5000'
  //  'http://localhost:5000';

const TOKEN_KEY = 'shuddhik_token';

export function getToken(): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem(TOKEN_KEY);
}

export function setToken(token: string) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(TOKEN_KEY, token);
}

export function clearToken() {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(TOKEN_KEY);
}

type Query = Record<string, string | number | boolean | undefined>;

function buildUrl(path: string, query?: Query): string {
  const url = `${BASE_URL}${path}`;
  if (!query) return url;
  const params = new URLSearchParams();
  for (const [k, v] of Object.entries(query)) {
    if (v !== undefined && v !== null) params.set(k, String(v));
  }
  const qs = params.toString();
  return qs ? `${url}?${qs}` : url;
}

export class ApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.status = status;
    this.name = 'ApiError';
  }
}

export interface ApiEnvelope<T> {
  data: T;
  pagination?: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
  message?: string;
  success?: boolean;
}

export async function apiRequestRaw<T>(
  path: string,
  options: {
    method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
    body?: unknown;
    query?: Query;
    auth?: boolean; // attach bearer token if present
    headers?: Record<string, string>;
  } = {}
): Promise<ApiEnvelope<T>> {
  const { method = 'GET', body, query, auth = false, headers = {} } = options;

  // FormData (file uploads) must NOT get a manual Content-Type — the browser
  // sets 'multipart/form-data; boundary=...' itself — and must NOT be
  // JSON.stringify'd, or the files/fields collapse into a useless string.
  const isFormData = typeof FormData !== 'undefined' && body instanceof FormData;

  const finalHeaders: Record<string, string> = {
    ...(isFormData ? {} : { 'Content-Type': 'application/json' }),
    ...headers,
  };

  if (auth) {
    const token = getToken();
    if (token) finalHeaders['Authorization'] = `Bearer ${token}`;
  }

  const res = await fetch(buildUrl(path, query), {
    method,
    headers: finalHeaders,
    body: isFormData ? (body as FormData) : body ? JSON.stringify(body) : undefined,
    cache: 'no-store',
  });

  let data: unknown = null;
  const text = await res.text();
  if (text) {
    try {
      data = JSON.parse(text);
    } catch {
      data = text;
    }
  }

  if (!res.ok) {
    let message = `Request failed with ${res.status}`;
    if (data && typeof data === 'object' && 'message' in data) {
      const msg = (data as { message: unknown }).message;
      if (typeof msg === 'string') message = msg;
    }
    throw new ApiError(message, res.status);
  }

  if (data && typeof data === 'object' && 'data' in data) {
    return data as ApiEnvelope<T>;
  }
  return { data: data as T };
}

export async function apiRequest<T>(
  path: string,
  options: {
    method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
    body?: unknown;
    query?: Query;
    auth?: boolean; // attach bearer token if present
    headers?: Record<string, string>;
  } = {}
): Promise<T> {
  const envelope = await apiRequestRaw<T>(path, options);
  return envelope.data;
}

export const api = {
  get: <T>(path: string, query?: Query, auth = false) =>
    apiRequest<T>(path, { method: 'GET', query, auth }),
  getEnvelope: <T>(path: string, query?: Query, auth = false) =>
    apiRequestRaw<T>(path, { method: 'GET', query, auth }),
  post: <T>(path: string, body?: unknown, auth = false) =>
    apiRequest<T>(path, { method: 'POST', body, auth }),
  put: <T>(path: string, body?: unknown, auth = false) =>
    apiRequest<T>(path, { method: 'PUT', body, auth }),
  patch: <T>(path: string, body?: unknown, auth = false) =>
    apiRequest<T>(path, { method: 'PATCH', body, auth }),
  del: <T>(path: string, auth = false) =>
    apiRequest<T>(path, { method: 'DELETE', auth }),
};

export const API_URL = BASE_URL;