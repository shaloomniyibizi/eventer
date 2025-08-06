import GitHub from "@auth/core/providers/github";
import Google from "@auth/core/providers/google";
import { Password } from "@convex-dev/auth/providers/Password";
import { convexAuth } from "@convex-dev/auth/server";

export const { auth, signIn, signOut, store, isAuthenticated } = convexAuth({
  providers: [
    GitHub,
    Google,
    // Password({ reset: ResendOTPPasswordReset, verify: ResendOTP }),
    Password({
      profile(params) {
        return {
          email: params.email as string,
          name: params.name as string,
          // Add any additional profile fields you want to store
        };
      },
    }),
  ],
  callbacks: {
    async createOrUpdateUser(ctx, args) {
      try {
        const existingUser = await ctx.db
          .query("users")
          // @ts-ignore
          .withIndex("email", (q) => q.eq("email", args.profile.email))
          .first();
        // throw an error if the user already exists
        if (existingUser && existingUser._id) {
          throw new Error("User with this email already exists");
        }

        if (!args.profile.email) {
          throw new Error("EMAIL_REQUIRED");
        }
        if (existingUser && existingUser.isBlocked) {
          throw new Error("ACCOUNT_BLOCKED");
        }

        return (
          existingUser?._id ??
          (await ctx.db.insert("users", {
            email: args.profile.email,
            name: args.profile.name || args.profile.email?.split("@")[0],
            createdAt: Date.now(),
          }))
        );
      } catch (error) {
        console.error("User creation error:", error);
        throw error;
      }
    },
  },
});
