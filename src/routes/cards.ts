import { Router, Request, Response } from "express";
import cardsService from "../service/cards.service";
import {
  isBusiness,
  validateCard,
  validateToken,
  validateIsAdmin,
} from "../middleware";
import { isCardOwner } from "../middleware/is-card-owner";
import { isCardOwnerOrAdmin } from "../middleware/is-card-owner-or-admin";

const router = Router();

/* =========================
   GET ALL CARDS
========================= */
router.get("/", async (_req, res) => {
  const cards = await cardsService.getAllCards();
  res.json({ cards });
});

/* =========================
   CREATE CARD (BUSINESS ONLY)
========================= */
router.post(
  "/",
  validateToken,
  ...isBusiness,
  validateCard,
  async (req: Request, res: Response) => {
    const userId = req.user!._id.toString();

    const card = await cardsService.createCard(req.body, userId);

    res.status(201).json({ card });
  }
);

/* =========================
   MY CARDS
========================= */
router.get("/my-cards", validateToken, async (req: any, res: Response) => {
  const userId = req.user!._id.toString();

  const cards = await cardsService.getMyCards(userId);

  res.json({ cards });
});

/* =========================
   GET SINGLE CARD
========================= */
router.get("/:id", async (req, res) => {
  const card = await cardsService.getCard(req.params.id as string);

  res.json({ card });
});

/* =========================
   UPDATE CARD (OWNER ONLY)
========================= */
router.put(
  "/:id",
  validateToken,
  isCardOwner,
  validateCard,
  async (req: any, res: Response) => {
    const card = await cardsService.editCard(req.card, req.body);

    res.json({ card });
  }
);

/* =========================
   LIKE / UNLIKE
========================= */
router.patch("/:id/like", validateToken, async (req: any, res: Response) => {
  const userId = req.user!._id.toString();

  const card = await cardsService.likeCard(req.params.id as string, userId);

  res.json({ card });
});

/* =========================
   DELETE CARD (OWNER OR ADMIN)
========================= */
router.delete(
  "/:id",
  validateToken,
  isCardOwnerOrAdmin,
  async (req: any, res: Response) => {
    await cardsService.deleteCard(req.params.id);

    res.status(204).send();
  }
);

/* =========================
   ADMIN ONLY - UPDATE BIZ NUMBER
========================= */
router.patch(
  "/:id/biz-number",
  validateToken,
  validateIsAdmin,
  async (req: Request, res: Response) => {
    if (!req.body?.bizNumber) {
      return res.status(400).json({
        message: "bizNumber is required",
      });
    }

    const card = await cardsService.updateBizNumber(
      req.params.id as string,
      Number(req.body.bizNumber)
    );

    res.json({ card });
  }
);

export { router as cardsRouter };