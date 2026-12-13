import type {CardData} from "../interfaces/CardData.js";
import type {UserData} from "../interfaces/UserData.js";


type HttpMethod = "GET" | "POST" | "PATCH" | "PUT" | "DELETE";
interface apiOptions {
  baseUrl: string;
  headers: {
    authorization: string;
    "Content-Type": string;
  };
}

export class Api {
	private baseUrl: string;
  private headers: { authorization: string; "Content-Type": string };
  constructor(options: apiOptions) {
    this.baseUrl = options.baseUrl;
    this.headers = options.headers;
  }

  async HTTPRequest<T>(endpoint: string, method: HttpMethod, body?: unknown): Promise<T> {
    const options: RequestInit = { method, headers: this.headers };
    if (body !== undefined) {
      options.body = JSON.stringify(body);
    }
    const res = await fetch(`${this.baseUrl}${endpoint}`, options);
    if (!res.ok) {
      throw new Error(`Error: ${res.status}`);
    }
    return (await res.json()) as T;
  }
  getInitialCards(): Promise<CardData[]> {
    return this.HTTPRequest<CardData[]>("/cards", "GET");
  }
  getUserInfo(): Promise<UserData> {
    return this.HTTPRequest<UserData>("/users/me", "GET");
  }
  setUserInfo(data: { name: string; about: string }): Promise<UserData> {
    return this.HTTPRequest<UserData>("/users/me", "PATCH", data);
  }
  setAvatar(data: { avatar: string }): Promise<UserData> {
    return this.HTTPRequest<UserData>("/users/me/avatar", "PATCH", data);
  }
  addCard(data: Pick<CardData, "name" | "link">): Promise<CardData> {
    return this.HTTPRequest<CardData>("/cards", "POST", data);
  }
  removeCard(cardId: string): Promise<CardData> {
    return this.HTTPRequest<CardData>(`/cards/${cardId}`, "DELETE");
  }
  toggleLikedCard(cardId: string, isLiked: boolean): Promise<CardData> {
    const method: HttpMethod = isLiked ? "DELETE" : "PUT";
    return this.HTTPRequest<CardData>(`/cards/${cardId}/likes`, method);
  }
  addLike(cardId: string): Promise<CardData> {
    return this.HTTPRequest<CardData>(`/cards/${cardId}/likes`, "PUT");
  }
  removeLike(cardId: string): Promise<CardData> {
    return this.HTTPRequest<CardData>(`/cards/${cardId}/likes`, "DELETE");
  }


}

const tokenApi = "ec11ff81-b061-43b7-92de-f505e22826c4";
const api = new Api({
  //baseUrl: "https://around-api.es.tripleten-services.com/v1",
  baseUrl: "http://localhost:3001",
  headers: {
    authorization: tokenApi,
    "Content-Type": "application/json"
  }
});

export default api;


import type { CurrentUser } from "../types/types.js";

const AUTH_URL = "https://se-register-api.en.tripleten-services.com/v1";

async function authRequest(path: string, options: RequestInit = {}) {
  const res = await fetch(`${AUTH_URL}${path}`, {
    ...options,
    headers: {
    "Content-Type": "application/json",
    ...options.headers,
    },
  });
  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.error || error.message || "Error de autenticación");
  }
  return res.json();
}

export async function getCurrentUser(token: string): Promise<CurrentUser> {
  const { data } = await authRequest("/users/me", {
    headers: { Authorization: `Bearer ${token}` },
  });
  return data;
}

export async function loginUser(
  email: string,
  password: string,
): Promise<{ token: string; user: CurrentUser }> {
  const { token } = await authRequest("/signin", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
  const user = await getCurrentUser(token);
  return { token, user };
}

export async function registerUser(
  email: string,
  password: string,
): Promise<CurrentUser> {
  const { data } = await authRequest("/signup", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
  return data;
}