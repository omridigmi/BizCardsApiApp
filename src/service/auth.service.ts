import bcrypt from "bcrypt";
import { JWTPayload, jwtVerify, SignJWT } from "jose";
import env from "../config";

const getSecretKey = () => new TextEncoder().encode(env.JWT_SECRET);

const authService = {
  hashPassword: (plainTextPassword: string, rounds = 12) => {
    return bcrypt.hash(plainTextPassword, rounds);
  },

  validatePassword: (plainTextPassword: string, hash: string) => {
    return bcrypt.compare(plainTextPassword, hash);
  },

  generateJWT: (payload: JWTPayload) => {
    return new SignJWT(payload)
      .setProtectedHeader({ alg: "HS256" })
      .setIssuedAt()
      .setExpirationTime("2h")
      .sign(getSecretKey());
  },

  verifyJWT: async (token: string) => {
    const { payload } = await jwtVerify<JWTPayload>(
      token,
      getSecretKey()
    );

    return payload;
  },
};

export { authService };