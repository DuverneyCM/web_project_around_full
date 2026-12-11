import { Router } from "express";
import {
  getUsers, getMyUser, getUserByID,
  createUserWithData, createUserTemplate,
  updateMyUserInfo, updateMyUserAvatar,
  updateUserInfoById, updateUserAvatarById,
} from "../controllers/users.js";

const usersRouter = Router();

usersRouter.get("/", getUsers);
usersRouter.get("/me", getMyUser);
usersRouter.get("/:id", getUserByID);
usersRouter.post("/", createUserWithData);
usersRouter.post("/new", createUserTemplate);
usersRouter.patch("/me/avatar", updateMyUserAvatar);
usersRouter.patch("/me", updateMyUserInfo);
usersRouter.patch("/:id/avatar", updateUserAvatarById);
usersRouter.patch("/:id", updateUserInfoById);


export { usersRouter };