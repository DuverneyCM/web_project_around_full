import type {CardData} from "../interfaces/CardData.js";
import type {UserData} from "../interfaces/UserData.js";
import type {CurrentUser, CurrentToken} from "../types/types.js";


type HttpMethod = "GET" | "POST" | "PATCH" | "PUT" | "DELETE";
interface apiOptions {
  baseUrl: string;
  headers: {
    "Content-Type": string;
  };
}

export class Api {
	private baseUrl: string;
  private headers: { "Content-Type": string };
  constructor(options: apiOptions) {
    this.baseUrl = options.baseUrl;
    this.headers = options.headers;
  }

  private async HTTPRequest<T>(endpoint: string, method: HttpMethod, body?: unknown): Promise<T> {
    const token = localStorage.getItem("auth-token");
    const options: RequestInit = {
      method,
      headers: {
        ...this.headers,
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
    };
    if (body !== undefined) {
      options.body = JSON.stringify(body);
    }
    const res = await fetch(`${this.baseUrl}${endpoint}`, options);
    if (!res.ok) {
      let message = `Error: ${res.status}`;
      try {
        const payload = await res.json() as { message?: string; error?: string };
        message = payload.message || payload.error || message;
      } catch { /* response has no JSON body */ }
      throw new Error(message);
    }
    return (await res.json()) as T;
  }
  getAllCards(): Promise<CardData[]> {
    return this.HTTPRequest<CardData[]>("/cards/all", "GET");
  }
  getMyCards(): Promise<CardData[]> {
    return this.HTTPRequest<CardData[]>("/cards", "GET");
  }
  getCardsByUserId(userId: string): Promise<CardData[]> {
    return this.HTTPRequest<CardData[]>(`/cards/user/${encodeURIComponent(userId)}`, "GET");
  }
  getUserInfo(): Promise<UserData> {
    return this.HTTPRequest<UserData>("/users/me", "GET");
  }
  getUserById(userId: string): Promise<UserData> {
    return this.HTTPRequest<UserData>(`/users/${encodeURIComponent(userId)}`, "GET");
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


  private async authRequest<T>(endpoint: string, method: HttpMethod, options: RequestInit = {}):Promise<T> {
    const res = await fetch(`${this.baseUrl}${endpoint}`, {
      ...options,
      method,
      headers: {
      "Content-Type": "application/json",
      ...options.headers,
      },
    });
    if (!res.ok) {
      const error = await res.json();
      throw new Error(error.error || error.message || "Error de autenticación");
    }
    return res.json() as T;
  }

  registerUser(email: string, password: string): Promise<CurrentUser> {
    if (!email || !password ) throw new Error(`400 - uno de los campos se rellenó de forma incorrecta`);
    const user = this.authRequest<CurrentUser>("/signup", "POST", {
      body: JSON.stringify({ email, password }),
    });
    return user;
  }

  async loginUser(email: string, password: string): Promise<CurrentToken> {
    if (!email || !password ) throw new Error(`400 - no se ha proporcionado uno o más campos`);
    const { token, user } = await this.authRequest<CurrentToken>("/signin", "POST", {
      body: JSON.stringify({ email, password }),
    });
    if (!user) throw new Error(`401 - no se ha encontrado al usuario con el correo electrónico especificado`);
    return { token, user };
  }

  async getCurrentUser(token: string): Promise<CurrentUser> {
    if (!token || !this.isValidTokenJWT(token)) {
      throw new Error("400 — Token no proporcionado o proporcionado en formato incorrecto");
    }
    const user = await this.authRequest<CurrentUser>("/users/me", "GET", {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!user) throw new Error("401 — El token provisto es inválido");
    return user;
  }

  private isValidTokenJWT(token:string) {
    if (typeof token !== "string") return false;

    const trimmed = token.trim();
    const parts = trimmed.split(".");
    const base64UrlRegex = /^[A-Za-z0-9_-]+$/;

    if (parts.length !== 3) return false;
    if (!parts[0] || !parts[1] || !base64UrlRegex.test(parts[0]) || !base64UrlRegex.test(parts[1])) return false;
    if (parts[2] && !base64UrlRegex.test(parts[2])) return false;

    return true;
  }
}


const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3001";
const api = new Api({
  baseUrl: API_URL,
  headers: {
    "Content-Type": "application/json"
  }
});

export default api;
