/* eslint-disable @typescript-eslint/no-unused-vars */

import authConfig from "@/auth.config";
import { DrizzleAdapter } from "@auth/drizzle-adapter";
import NextAuth, { DefaultSession } from "next-auth";
import { JWT } from "next-auth/jwt";
import { Role } from "./validaton-schema";
import { findUserById } from "./actions/user";
import { db } from "./db";

export type ExtendedUser = DefaultSession["user"] & {
  id: string;
  role: Role;
  departmentId: string | null; // ✅ added
};

declare module "next-auth" {
  interface Session {
    user: ExtendedUser;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    role?: Role;
    departmentId?: string | null; // ✅ added
  }
}

export const { auth, handlers, signIn, signOut } = NextAuth({
  adapter: DrizzleAdapter(db),
  session: { strategy: "jwt" },
  pages: {
    signIn: "/auth/login",
    error: "/auth/error",
  },
  callbacks: {
    async signIn({ user }) {
      const existingUser = await findUserById(user.id!);
      if (!existingUser || !existingUser?.emailVerified) {
        return false;
      }
      return true;
    },

    async jwt({ token }) {
      if (!token.sub) return token;
      if (token.role && token.departmentId !== undefined) return token;
      const existingUser = await findUserById(token.sub);
      if (!existingUser) return token;

      token.role = existingUser.role;
      token.departmentId = existingUser.departmentId ?? null; // ✅ added

      return token;
    },

    async session({ session, token }) {
      if (token.sub && session.user) {
        session.user.id = token.sub;
      }
      if (token.role && session.user) {
        session.user.role = token.role;
      }
      if (session.user) {
        session.user.departmentId = token.departmentId ?? null; // ✅ added
      }

      return session;
    },
  },
  ...authConfig,
});