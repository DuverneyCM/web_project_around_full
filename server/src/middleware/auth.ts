import type { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

export const auth = (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    throw Object.assign(new Error(`Se requiere un token de autorización`), { statusCode: 401 });
    return;
  }

  try {
    const token = authHeader.split(' ')[1] as string;
    const decoded = jwt.verify(token, process.env.JWT_SECRET!) as { userId: string };
    req.user = { _id: decoded.userId };
    next();
  } catch {
    throw Object.assign(new Error(`Token inválido o expirado`), { statusCode: 401 });
  }
};