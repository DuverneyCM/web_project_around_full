import type { RequestHandler, Request, Response } from "express";
import Card, {type CardDocument} from "../models/card.js";
import mongoose from "mongoose";

export const getCards: RequestHandler = async (req: Request, res: Response) => {
  const userId = validateUserId(req.user?._id);
  const cards = await Card.find({});
  validateCardFound(cards)
  const cardsWithIsLiked = cards.map((card) => validateIsLiked(card, userId));
  res.json( cardsWithIsLiked );
}

export const getMyCards: RequestHandler = async (req: Request, res: Response) => {
  const userId = validateUserId(req.user?._id);
  const cards = await Card.find({ owner: new mongoose.Types.ObjectId(userId) });
  validateCardFound(cards);
  const cardsWithIsLiked = cards.map((card) => validateIsLiked(card, userId));
  res.json(cardsWithIsLiked);
};

export const getCardsByUserId: RequestHandler = async (req: Request, res: Response) => {
  const userId = validateUserId(req.user?._id);
  const ownerId = validateUserId(req.params.id as string|undefined);
  const cards = await Card.find({ owner: new mongoose.Types.ObjectId(ownerId) });
  validateCardFound(cards);
  res.json(cards.map((card) => validateIsLiked(card, userId)));
};

export const createCard: RequestHandler = async (req: Request, res: Response) => {
  const userId = validateUserId(req.user?._id);
  const { name, link } = req.body;
  if (!name || !link ) {
    throw Object.assign(new Error(`Faltan campos obligatorios: {name, link}`), { statusCode: 400 });
  }
  await validateImageUrl(link);
  const owner = new mongoose.Types.ObjectId(validateUserId(req.user?._id));
  const likes:mongoose.Types.ObjectId[] = [];
  const createdAt = new Date().toISOString();
  const card = await Card.create({ name, link, owner, likes, createdAt });
  const cardWithIsLiked = validateIsLiked(validateCardCreated(card), userId);
  res.status(201).json( cardWithIsLiked );
}

async function validateImageUrl(value: unknown): Promise<void> {
  let url: URL;
  try {
    url = new URL(String(value));
    if (!['http:', 'https:'].includes(url.protocol)) throw new Error();
  } catch {
    throw Object.assign(new Error('La URL debe usar HTTP o HTTPS.'), { statusCode: 400 });
  }
  try {
    const response = await fetch(url, { method: 'GET', redirect: 'follow', signal: AbortSignal.timeout(10000) });
    if (!response.ok || !response.headers.get('content-type')?.toLowerCase().startsWith('image/')) {
      throw Object.assign(new Error('La URL no entrega una imagen válida.'), { statusCode: 400 });
    }
    await response.body?.cancel();
  } catch (error) {
    if ((error as { statusCode?: number }).statusCode) throw error;
    throw Object.assign(new Error('No se pudo verificar la URL de imagen.'), { statusCode: 400 });
  }
}

export const deleteCard = async (req: Request, res: Response) => {
  const userId = validateUserId(req.user?._id);
  const id = validateCardId(req.params.id as string|undefined);
  const card = await Card.findById(id);
  if (!card)
    throw Object.assign(new Error('No se encontró la imagen.'), { statusCode: 404 });
  if (card.owner.toString() !== userId)
    throw Object.assign(new Error('No puedes eliminar una imagen que no es tuya.'), { statusCode: 403 });
  await card.deleteOne();

  const cardWithIsLiked = validateIsLiked(card, userId);
  res.json( cardWithIsLiked );
};

export const likeCard = async (req: Request, res: Response) => {
  const userId = validateUserId(req.user?._id);
  const id = validateCardId(req.params.id as string|undefined);
  const card = await Card.findById(id);
  if (!card)
    throw Object.assign(new Error('No se encontró la imagen.'), { statusCode: 404 });
  if (card.owner.toString() !== userId)
    throw Object.assign(new Error('No puedes dar/quitar like a una imagen que no es tuya, aunque debería :('), { statusCode: 403 });
  await card.updateOne(
    { $addToSet: { likes: req.user?._id } },
    { returnDocument: 'after' }
  );
  const cardWithIsLiked = validateIsLiked(card, userId);
  res.json( cardWithIsLiked );
};

export const unlikeCard = async (req: Request, res: Response) => {
  const userId = validateUserId(req.user?._id);
  const id = validateCardId(req.params.id as string|undefined);
  const card = await Card.findById(id);
  if (!card)
    throw Object.assign(new Error('No se encontró la imagen.'), { statusCode: 404 });
  if (card.owner.toString() !== userId)
    throw Object.assign(new Error('No puedes dar/quitar like a una imagen que no es tuya, aunque debería :('), { statusCode: 403 });
  await card.updateOne(
    { $pull: { likes: req.user?._id } },
    { returnDocument: 'after' }
  );
  const cardWithIsLiked = validateIsLiked(card, userId);
  res.json( cardWithIsLiked );
};

// Functions
function validateUserId(userId:string|undefined): string {
  if (!userId) {
    throw Object.assign(new Error('Usuario no existe o no autorizado.'), { statusCode: 401 });
  }
  if (typeof userId !== "string" || !mongoose.Types.ObjectId.isValid(userId)) {
    throw Object.assign(new Error(`Error de autenticación: userID invalido`), { statusCode: 400 });
  }
  return userId;
}
function validateCardId(cardId:string|undefined): string {
  if (typeof cardId !== "string" || !mongoose.Types.ObjectId.isValid(cardId)) {
    throw Object.assign(new Error(`cardId con formato invalido`), { statusCode: 400 });
  }
  return cardId;
}
function validateCardFound(cards:CardDocument[]) {
  if (!cards) throw Object.assign(new Error(`Error al obtener las tarjetas. Intentelo más tarde`), { statusCode: 500 });
  return cards;
}
function validateCardCreated(card:CardDocument|null) {
  if (!card) throw Object.assign(new Error(`No se pudo crear la tarjeta en este momento. Inténtelo más tarde`), { statusCode: 500 });
  return card;
}
function validateIsLiked(card:CardDocument, userId?:string) {
  const { _id, name, link, owner, createdAt, likes } = card;
  return {
    _id: _id.toString(),
    name,
    link,
    owner: owner.toString(),
    createdAt: new Date(createdAt).toISOString(),
    isLiked: likes.some((id) => id.toString() === userId),
  };
}
