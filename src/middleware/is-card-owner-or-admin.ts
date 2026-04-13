import { RequestHandler } from "express";
import { Card } from "../database/models";
import { HttpError, NotFoundError } from "../error/custom-error";

declare global {
    namespace Express {
        interface Request {
            user?: { _id: string; isAdmin?: boolean };
            card?: any;
        }
    }
}

export const isCardOwnerOrAdmin: RequestHandler = async (req, _res, next) => {
    try {
        const userId = req.user?._id as string;
        const isAdmin = req.user?.isAdmin;
        const cardId = req.params.id;

        if (!userId) {
            throw new HttpError("Unauthorized", 401);
        }

        const card = await Card.findById(cardId);

        if (!card) {
            throw new NotFoundError("Card not found");
        }

        if (card.userId.toString() !== userId && !isAdmin) {
            throw new HttpError("Not allowed", 403);
        }

        req.card = card;

        next();
    } catch (err) {
        next(err);
    }
};