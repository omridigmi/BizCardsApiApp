import { User } from "../database/models";
import { HttpError, NotFoundError } from "../error/custom-error";
import type { User as UserFromClient } from "../validations";
import { authService } from "./auth.service";


const usersService = {
  /* =========================
     CREATE USER
  ========================= */
  createUser: async (userData: UserFromClient) => {
    const user = new User(userData);

    const userExist = await User.findByEmail(user.email);

    if (userExist) {
      throw new HttpError("This email is already taken", 400);
    }

    await user.setPassword(user.password);

    const savedUser = await user.save();

    const { password, ...userWithoutPassword } = savedUser.toObject();

    return userWithoutPassword;
  },

  /* =========================
     GET ALL USERS
  ========================= */
  getAllUsers: async () => {
    return await User.find({}, { password: 0 });
  },

  /* =========================
     LOGIN
  ========================= */
  login: async (email: string, password: string) => {
    const user = await User.findOne(
      { email },
      {
        password: 1,
        email: 1,
        isAdmin: 1,
        failedLoginAttempts: 1,
        lockUntil: 1,
      }
    );

    if (!user) {
      throw new HttpError("Incorrect email or password", 400);
    }

    // 🔒 Account is locked
    if (user.lockUntil && user.lockUntil.getTime() > Date.now()) {
      const remainingMs = user.lockUntil.getTime() - Date.now();
      const hours = Math.ceil(remainingMs / (1000 * 60 * 60));

      throw new HttpError(
        `Account locked. Try again in ${hours} hour(s)`,
        403
      );

    }

    const isPasswordValid = await authService.validatePassword(
      password,
      user.password
    );

    // ❌ Incorrect password
    if (!isPasswordValid) {
      const newAttempts = (user.failedLoginAttempts ?? 0) + 1;

      const remaining = Math.max(0, 3 - newAttempts);

      user.failedLoginAttempts = newAttempts;

      // 🔒 Lock after 3 failed attempts
      if (newAttempts >= 3) {
        user.lockUntil = new Date(Date.now() + 24 * 60 * 60 * 1000);
        user.failedLoginAttempts = 0;
      }

      await user.save();

      throw new HttpError(
        remaining > 0
          ? `Incorrect password. You have ${remaining} attempts left.`
          : "Account locked due to too many failed attempts. Try again in 24 hours",
        400
      );
    }

    // ✅ Success → Reset
    user.failedLoginAttempts = 0;
    user.lockUntil = null;
    await user.save();

    return authService.generateJWT({
      email: user.email,
      isAdmin: user.isAdmin ?? false,
    });
  },
  // GET USER BY ID
  getUser: async (id: string) => {
    const user = await User.findById(id);

    if (!user) {
      throw new NotFoundError("No such user");
    }

    return user;
  },


  // PUT - UPDATE USER
  updateUser: async (id: string, userData: Partial<UserFromClient>) => {
    const user = await User.findByIdAndUpdate(id, userData, {
      new: true,
    });

    if (!user) {
      throw new NotFoundError("No such user");
    }

    return user;
  },


  // PATCH - CHANGE IS_BUSINESS
  changeIsBusiness: async (id: string) => {
    const user = await User.findById(id);

    if (!user) {
      throw new NotFoundError("No such user");
    }

    user.isBusiness = !user.isBusiness;

    await user.save();

    return user;
  },


  // DELETE USER
  deleteUser: async (id: string) => {
    const user = await User.findByIdAndDelete(id);

    if (!user) {
      throw new NotFoundError("No such user");
    }

    return user;
  },
};

export default usersService;