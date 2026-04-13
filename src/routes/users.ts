import { Router } from "express";
import { loginSchema } from "../validations";
import usersService from "../service/users.service";
import {
  validateUser,
  validateLogin,
  validateIsAdmin,
  isOwnerOrAdmin,
  validateUserUpdate,
} from "../middleware";

const router = Router();

// POST http://localhost:PORT/api/v1/users/login
router.post("/login", validateLogin, async (req, res) => {
  const { email, password } = req.body;
  const token = await usersService.login(email, password);

  res.json({ token });
});

// POST http://localhost:PORT/api/v1/users
router.post("/", validateUser, async (req, res) => {
  const user = await usersService.createUser(req.body);

  res.status(201).json({ user });
});

// GET http://localhost:PORT/api/v1/users
router.get("/", ...validateIsAdmin, async (req, res) => {
  const users = await usersService.getAllUsers();

  res.json({ users });
});

// GET http://localhost:PORT/api/v1/users/:id
router.get("/:id", ...isOwnerOrAdmin, async (req, res) => {
  const user = await usersService.getUser(req.params.id as string);

  res.json({ user });
});

// PUT http://localhost:PORT/api/v1/users/:id
router.put("/:id", validateUserUpdate, ...isOwnerOrAdmin, async (req, res) => {
  const user = await usersService.updateUser(req.params.id as string, req.body);

  res.json({ user });
});

// PATCH http://localhost:PORT/api/v1/users/:id/isBusiness
router.patch("/:id/isBusiness", ...isOwnerOrAdmin, async (req, res) => {
  const user = await usersService.changeIsBusiness(req.params.id as string);

  res.json({ user });
});

// DELETE http://localhost:PORT/api/v1/users/:id
router.delete("/:id", ...isOwnerOrAdmin, async (req, res) => {
  const user = await usersService.deleteUser(req.params.id as string);

  res.status(204).json({ user }); // Not really need to send back the user
});

export { router as usersRouter };
