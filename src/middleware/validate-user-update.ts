import { RequestHandler } from "express";
import { userUpdateSchema } from "../validations/user-update-schema";

export const validateUserUpdate: RequestHandler = (req, _res, next) => {
    try {
        const parsed = userUpdateSchema.parse(req.body);

        req.body = parsed;
        next();
    } catch (err) {
        next(err);
    }
};