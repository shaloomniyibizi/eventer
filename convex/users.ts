import { query } from "./_generated/server";
import { auth } from "./auth";

export const getCurrentUser = query({
  args: {},
  handler: async (ctx) => {
    const userId = await auth.getUserId(ctx);

    if (!userId) {
      throw new Error("UNAUTHORIZED");
    }

    try {
      const user = await ctx.db.get(userId);

      if (!user) {
        throw new Error("USER_NOT_FOUND");
      }

      if (user.isBlocked) {
        throw new Error("ACCOUNT_BLOCKED");
      }

      if (!user.email) {
        throw new Error("EMAIL_NOT_VERIFIED");
      }

      return user;
    } catch (error) {
      console.error("Get user error:", error);
      throw error;
    }
  },
});
