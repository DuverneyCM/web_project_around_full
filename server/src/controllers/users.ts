import type { RequestHandler, Request, Response } from "express";
import User, {type UserDocument} from "../models/user.js";
import mongoose from "mongoose";

export const getUsers: RequestHandler = async (req: Request, res: Response) => {
  validateUserId(req.user?._id);
  const users = await User.find({});
  res.json(users);
};

export const getMyUser: RequestHandler = async (req: Request, res: Response) => {
  const id = validateUserId(req.user?._id);
  const user = await User.findById(id);
  res.json( validateUserFound(user) );
}

export const getUserByID: RequestHandler = async (req: Request, res: Response) => {
  const id = validateUserId(req.params.id as string|undefined);
  const user = await User.findById(id);
  res.json( validateUserFound(user) );
}

export const createUserWithData: RequestHandler = async (req: Request, res: Response) => {
  const {name, about, avatar} = req.body;
  if (!name || !about || !avatar ) {
    throw Object.assign(new Error(`Faltan campos obligatorios: {name, about, avatar}`), { statusCode: 400 });
  }
  const user = await User.create({name, about, avatar});
  res.status(201).json( validateUserCreated(user) );
}

export const createUserTemplate: RequestHandler = async (req: Request, res: Response) => {
  const user = await User.create({
    name: "Nuevo Usuario",
    about: "Descripción del nuevo usuario",
    avatar: "https://example.com/avatar.jpg"
  });
  res.status(201).json( validateUserCreated(user) );
}

export const updateUserInfoById: RequestHandler = async (req: Request, res: Response) => {
  const id = validateUserId(req.params.id as string|undefined);
  const { name, about } = req.body;
  if (!name || !about ) {
    throw Object.assign(new Error(`Faltan campos obligatorios: {name, about}`), { statusCode: 400 });
  }
  const user = await User.findByIdAndUpdate( id, { name, about },
    { returnDocument: 'after', runValidators: true }
  );
  res.json( validateUserUpdated(user) );
};

export const updateUserAvatarById: RequestHandler = async (req: Request, res: Response) => {
  const id = validateUserId(req.params.id as string|undefined);
  const { avatar } = req.body;
  if ( !avatar ) {
    throw Object.assign(new Error(`Faltan campos obligatorios: {avatar}`), { statusCode: 400 });
  }
  const user = await User.findByIdAndUpdate( id, { avatar },
    { returnDocument: 'after', runValidators: true }
  );
  res.json( validateUserUpdated(user) );
};

export const updateMyUserInfo: RequestHandler = async (req: Request, res: Response) => {
  const id = validateUserId(req.user?._id);
  const { name, about } = req.body;
  if (!name || !about ) {
    throw Object.assign(new Error(`Faltan campos obligatorios: {name, about}`), { statusCode: 400 });
  }
  const user = await User.findByIdAndUpdate( id, { name, about },
    { returnDocument: 'after', runValidators: true }
  );
  res.json( validateUserUpdated(user) );
};

export const updateMyUserAvatar: RequestHandler = async (req: Request, res: Response) => {
  const id = validateUserId(req.user?._id);
  const { avatar } = req.body;
  if ( !avatar ) {
    throw Object.assign(new Error(`Faltan campos obligatorios: {avatar}`), { statusCode: 400 });
  }
  const user = await User.findByIdAndUpdate( id, { avatar },
    { returnDocument: 'after', runValidators: true }
  );
  res.json( validateUserUpdated(user) );
};

// Functions

function validateUserId(userId:string|undefined) {
  if (!mongoose.Types.ObjectId.isValid(String(userId))) {
    throw Object.assign(new Error(`Error de autenticación: userID invalido`), { statusCode: 400 });
  }
  return userId;
}
function validateUserFound(user:UserDocument|null) {
  if (!user) throw Object.assign(new Error(`Usuario no encontrado`), { statusCode: 404 });
  return user;
}
function validateUserCreated(user:UserDocument|null) {
  if (!user) throw Object.assign(new Error(`No se pudo crear el usuario en este momento. Inténtelo más tarde`), { statusCode: 500 });
  return user;
}
function validateUserUpdated(user:UserDocument|null) {
  if (!user) throw Object.assign(new Error(`Actualización no completada: no se encontró el usuario en la base de datos`), { statusCode: 404 });
  return user;
}