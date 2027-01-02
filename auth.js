import NextAuth, { CredentialsSignin } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { authConfig } from "./auth.config";
import { dbConnect } from "./lib/mongodb";
import User from "./models/User";

class AccountStatusSignin extends CredentialsSignin {
  constructor(code) {
    super(code);
    this.code = code;
  }
}

export const { handlers, auth, signIn, signOut } = NextAuth({
  ...authConfig,
  providers: [
    Credentials({
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        const debug = process.env.NODE_ENV !== "production";
        if (debug) console.log("[AUTH] authorize() called");

        if (!credentials?.email || !credentials?.password) {
          return null;
        }

        await dbConnect();

        const user = await User.findOne({ email: credentials.email.toLowerCase() }).select("+passwordHash");
        if (debug) console.log("[AUTH] User found:", Boolean(user));

        if (!user) {
          if (debug) console.log("[AUTH] User not found in DB");
          return null;
        }

        if (user.role !== "admin" && user.role !== "customer") {
          return null;
        }

        if (!user.passwordHash) {
          if (debug) console.log("[AUTH] User has no passwordHash on document");
          return null;
        }

        const ok = await bcrypt.compare(credentials.password, user.passwordHash);
        if (debug) console.log("[AUTH] Password match:", ok);

        if (!ok) {
          user.failedLoginCount = (user.failedLoginCount || 0) + 1;
          await user.save();
          return null;
        }

        if (debug) console.log("[AUTH] User status:", user.status);

        // Pending users may have isActive:false — still allow login (middleware restricts them).
        if (user.isActive === false && user.status !== "pending_approval") {
          throw new AccountStatusSignin("deactivated");
        }

        if (user.status === "suspended") {
          throw new AccountStatusSignin("suspended");
        }

        if (debug) console.log("[AUTH] Login successful");
        user.lastLoginAt = new Date();
        user.last_login = user.lastLoginAt;
        user.failedLoginCount = 0;
        await user.save();

        return {
          id: user._id.toString(),
          email: user.email,
          name: user.name,
          role: user.role,
          status: user.status,
        };
      },
    }),
  ],
});
