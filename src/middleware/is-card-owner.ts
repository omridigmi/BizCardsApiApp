import { RequestHandler } from "express";
import { Card } from "../database/models";
import { HttpError, NotFoundError } from "../error/custom-error";

export const isCardOwner: RequestHandler = async (req, _, next) => {
    try {
        const userId = req.user?._id?.toString();
        const cardId = req.params.id;

        if (!userId) {
            throw new HttpError("Unauthorized", 401);
        }

        const card = await Card.findById(cardId);

        if (!card) {
            throw new NotFoundError("Card not found");
        }

        if (card.userId.toString() !== userId) {
            throw new HttpError("Not allowed - not card owner", 403);
        }

        (req as any).card = card;

        next();
    } catch (err) {
        next(err);
    }
};