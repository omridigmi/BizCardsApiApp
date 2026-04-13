import { RequestHandler } from "express";
import { authService } from "../service";
import { User } from "../database/models";
import { UnauthorizedError } from "../error/custom-error";

const extractToken = (req: any) => {
  const authHeader = req.header("Authorization");

  if (authHeader?.toLowerCase().startsWith("bearer ")) {
    return authHeader.slice(7);
  }

  throw new UnauthorizedError("Missing Authorization token");
};

export const validateToken: RequestHandler = async (req, _res, next) => {
  try {
    const token = extractToken(req);

    const payload = await authService.verifyJWT(token);

    const user = await User.findOne({ email: payload.email });

    if (!user) {
      return next(new UnauthorizedError("User does not exist"));
    }

    // חשוב: שים user מינימלי כדי לא לחשוף סיסמא וכו'
    req.user = {
      _id: user._id.toString(),
      isAdmin: user.isAdmin ?? false,
    };

    return next();
  } catch (err: any) {
    // JWT expired
    if (err?.name === "TokenExpiredError" || err?.name === "JWTExpired") {
      return next(new UnauthorizedError("Token expired"));
    }

    // signature invalid
    if (err?.name === "JWSSignatureVerificationFailed") {
      return next(new UnauthorizedError("Invalid token signature"));
    }

    return next(new UnauthorizedError("Invalid token"));
  }
};