import type { RequestHandler, Request, Response } from "express";
import User, {type UserDocument} from "../models/user.js";
import mongoose from "mongoose";
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

export const getUsers: RequestHandler = async (req: Request, res: Response) => {
  validateUserId(req.user?._id);
  const users = await User.find({});
  if (!users)
    throw Object.assign(new Error('No se encontró la lista de usuarios.'), { statusCode: 404 });
  res.json(users.map(toUserData));
};

export const getMyUser: RequestHandler = async (req: Request, res: Response) => {
  const userId = validateUserId(req.user?._id);
  const user = await User.findById(userId);
  if (!user)
    throw Object.assign(new Error('Usuario no encontrado.'), { statusCode: 404 });
  res.json(toUserData(user));
}

export const getUserByID: RequestHandler = async (req: Request, res: Response) => {
  const id = validateUserId(req.params.id as string|undefined);
  const user = await User.findById(id);
  if (!user)
    throw Object.assign(new Error('Usuario no encontrado.'), { statusCode: 404 });
  res.json(toUserData(user));
}

export const createUserWithData: RequestHandler = async (req: Request, res: Response) => {
  const {name, about, avatar, email, password} = req.body;
  if (!name || !about || !avatar || !email || !password ) {
    throw Object.assign(new Error(`Faltan campos obligatorios: {name, about, avatar, email, password}`), { statusCode: 400 });
  }
  if (!(typeof name === 'string') || !(typeof about === 'string') || !(typeof avatar === 'string') ||
      !(typeof email === 'string') || !(typeof password === 'string')) {
    throw Object.assign(new Error(`Todos los campos deben ser texto`), { statusCode: 400 });
  }
  if (password.length < 8) {
    throw Object.assign(new Error(`Password debe ser mayor a 8 caracteres`), { statusCode: 400 });
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  try {
    const user = await User.create({ name, about, avatar, email, passwordHash: hashedPassword });
    res.status(201).json( validateUserCreated(user) );
  } catch (err: unknown) {
    if (err instanceof mongoose.mongo.MongoServerError && err.code === 11000) {
      throw Object.assign(new Error(`Ese email ya está en uso`), { statusCode: 409 });
    }
    throw err;
  }
}

export const createUserTemplate: RequestHandler = async (req: Request, res: Response) => {
  const {email, password} = req.body;
  if ( !email || !password ) {
    throw Object.assign(new Error(`Faltan campos obligatorios: {email, password}`), { statusCode: 400 });
  }
  if (!(typeof email === 'string') || !(typeof password === 'string')) {
    throw Object.assign(new Error(`Todos los campos deben ser texto`), { statusCode: 400 });
  }
  if (password.length < 8) {
    throw Object.assign(new Error(`Password debe ser mayor a 8 caracteres`), { statusCode: 400 });
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  try {
    const user = await User.create({ email, passwordHash: hashedPassword });
    res.status(201).json( validateUserCreated(user) );
  } catch (err: unknown) {
    if (err instanceof mongoose.mongo.MongoServerError && err.code === 11000) {
      throw Object.assign(new Error(`Ese email ya está en uso`), { statusCode: 409 });
    }
    throw err;
  }
}

export const login: RequestHandler = async (req: Request, res: Response) => {
  const {email, password} = req.body;
  if ( !email || !password ) {
    throw Object.assign(new Error(`Faltan campos obligatorios: {email, password}`), { statusCode: 400 });
  }

  const user = await User.findOne({ email }).select('+passwordHash');;
  if (!user) {
    throw Object.assign(new Error(`Credenciales inválidas`), { statusCode: 401 });
    return;
  }
  const isMatch = await bcrypt.compare(password, user.passwordHash);
  if (!isMatch) {
    throw Object.assign(new Error(`Credenciales inválidas`), { statusCode: 401 });
    return;
  }

  const token = jwt.sign({ _id: user._id.toString() }, process.env.JWT_SECRET!, {expiresIn: '7d'});
  res.status(201).json( validateUserLogged(user, token) );
}

export const updateUserInfoById: RequestHandler = async (req: Request, res: Response) => {
  const userID = validateUserId(req.user?._id);
  const id = validateUserId(req.params.id as string|undefined);
  const { name, about } = req.body;
  if (!name || !about ) {
    throw Object.assign(new Error(`Faltan campos obligatorios: {name, about}`), { statusCode: 400 });
  }

  if (userID !== id)
    throw Object.assign(new Error('No puedes modificar la información de otro usuario'), { statusCode: 403 });
  const userUpdated = await User.findByIdAndUpdate(
    id, { name, about }, { returnDocument: 'after', runValidators: true }
  );
  res.json(toUserData(validateUpdatedUser(userUpdated)));
};

export const updateUserAvatarById: RequestHandler = async (req: Request, res: Response) => {
  const userID = validateUserId(req.user?._id);
  const id = validateUserId(req.params.id as string|undefined);
  const { avatar } = req.body;
  if ( !avatar ) {
    throw Object.assign(new Error(`Faltan campos obligatorios: {avatar}`), { statusCode: 400 });
  }

  if (userID !== id)
    throw Object.assign(new Error('No puedes modificar la información de otro usuario'), { statusCode: 403 });
  const userUpdated = await User.findByIdAndUpdate(
    id, { avatar }, { returnDocument: 'after', runValidators: true }
  );
  res.json(toUserData(validateUpdatedUser(userUpdated)));
};

export const updateMyUserInfo: RequestHandler = async (req: Request, res: Response) => {
  const userId = validateUserId(req.user?._id);
  const { name, about } = req.body;
  if (!name || !about ) {
    throw Object.assign(new Error(`Faltan campos obligatorios: {name, about}`), { statusCode: 400 });
  }
  const userUpdated = await User.findByIdAndUpdate(
    userId, { name, about }, { returnDocument: 'after', runValidators: true }
  );
  res.json(toUserData(validateUpdatedUser(userUpdated)));
};

export const updateMyUserAvatar: RequestHandler = async (req: Request, res: Response) => {
  const userId = validateUserId(req.user?._id);
  const { avatar } = req.body;
  if ( !avatar ) {
    throw Object.assign(new Error(`Faltan campos obligatorios: {avatar}`), { statusCode: 400 });
  }
  await validateImageUrl(avatar);
  const userUpdated = await User.findByIdAndUpdate(
    userId, { avatar }, { returnDocument: 'after', runValidators: true }
  );
  res.json(toUserData(validateUpdatedUser(userUpdated)));
};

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

// Functions

function validateUserId(userId:string|undefined) {
  if (!mongoose.Types.ObjectId.isValid(String(userId))) {
    throw Object.assign(new Error(`Error de autenticación: userID invalido`), { statusCode: 400 });
  }
  if (!userId) {
    throw Object.assign(new Error('No autorizado.'), { statusCode: 401 });
  }
  return userId;
}
function validateUserCreated(user:UserDocument|null) {
  if (!user) throw Object.assign(new Error(`No se pudo crear el usuario en este momento. Inténtelo más tarde`), { statusCode: 500 });
  return { ...toUserData(user), email: user.email };
}
function validateUpdatedUser(user: UserDocument|null) {
  if (!user) throw Object.assign(new Error('No se encontró el usuario en la base de datos.'), { statusCode: 404 });
  return user;
}
function validateUserLogged(user:UserDocument|null, token:string) {
  if (!user) throw Object.assign(new Error(`No se pudo crear el usuario en este momento. Inténtelo más tarde`), { statusCode: 500 });
  return { user: { ...toUserData(user), email: user.email }, token: token };
}

function toUserData(user: UserDocument) {
  return {
    _id: user._id.toString(),
    name: user.name,
    about: user.about,
    avatar: user.avatar,
  };
}
