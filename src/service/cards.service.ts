import mongoose from "mongoose";
import { Card as CardFromClient } from "../validations";
import { Card } from "../database/models";
import { HttpError, NotFoundError } from "../error/custom-error";
import type { HydratedDocument } from "mongoose";
import { DBCard } from "../database/schema";

type CardDoc = HydratedDocument<DBCard>;

const validateObjectId = (id: string) => {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw new HttpError("Invalid ID format", 400);
  }
};

const cardsService = {
  createCard: async (data: CardFromClient, userId: string) => {
    const card = new Card(data);
    card.userId = userId;

    // generate unique bizNumber
    let bizNumber: number;

    while (true) {
      const random = Math.floor(Math.random() * 1_000_000);

      const exists = await Card.findOne({ bizNumber: random });

      if (!exists) {
        bizNumber = random;
        break;
      }
    }

    card.bizNumber = bizNumber;

    return await card.save();
  },

  getAllCards: async () => {
    return await Card.find();
  },

  getMyCards: async (userId: string) => {
    return await Card.find({ userId });
  },

  getCard: async (cardId: string) => {
    validateObjectId(cardId);

    const card = await Card.findById(cardId).select([
      "-__v",
      "-address._id",
      "-image._id",
    ]);

    if (!card) {
      throw new NotFoundError("Card not found");
    }

    return card;
  },

  editCard: async (card: CardDoc, data: Partial<CardFromClient>) => {
    Object.assign(card, data);
    await card.save();
    return card;
  },

  likeCard: async (cardId: string, userId: string) => {
    validateObjectId(cardId);

    const card = await Card.findById(cardId);

    if (!card) {
      throw new NotFoundError("Card not found");
    }

    const isLiked = card.likes.includes(userId);

    if (isLiked) {
      card.likes = card.likes.filter((id: string) => id !== userId);
    } else {
      card.likes.push(userId);
    }

    await card.save();

    return card;
  },

  deleteCard: async (cardId: string) => {
    validateObjectId(cardId);

    const card = await Card.findByIdAndDelete(cardId);

    if (!card) {
      throw new NotFoundError("Card not found");
    }

    return card;
  },

  // ⭐ ADMIN ONLY: update bizNumber
  updateBizNumber: async (cardId: string, bizNumber: number) => {
    validateObjectId(cardId);

    const card = await Card.findById(cardId);

    if (!card) {
      throw new NotFoundError("Card not found");
    }

    // check if bizNumber already exists
    const exists = await Card.findOne({
      bizNumber,
      _id: { $ne: cardId }, // 🔥 חשוב: לא להתנגש עם עצמו
    });

    if (exists) {
      throw new HttpError("Biz number already exists", 400);
    }

    card.bizNumber = bizNumber;

    return await card.save();
  },
};

export default cardsService;