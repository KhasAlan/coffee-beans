
import { NextAuthOptions } from "next-auth";
import GithubProvider from "next-auth/providers/github";
import GoogleProvider from "next-auth/providers/google";
import { prisma } from "@/lib/prisma";

type GithubProfile = {
  id?: number | string;
  login?: string;
  avatar_url?: string;
  html_url?: string;
  type?: string;
};

export const authOptions: NextAuthOptions = {
  providers: [
    GithubProvider({
      clientId: process.env.GITHUB_ID || "",
      clientSecret: process.env.GITHUB_SECRET || "",
    }),

    GoogleProvider({
      clientId: process.env.GOOGLE_ID || "",
      clientSecret: process.env.GOOGLE_SECRET || "",
    }),
  ],

  session: {
    strategy: "jwt",
  },

  callbacks: {
    async signIn({ account, profile }) {
      if (account?.provider !== "github") {
        return true;
      }

      const githubProfile = profile as GithubProfile;

      if (!githubProfile?.id || !githubProfile.login) {
        return false;
      }

      const now = new Date();

      const data = {
        githubId: String(githubProfile.id),
        login: githubProfile.login,
        avatarUrl: githubProfile.avatar_url ?? "",
        htmlUrl: githubProfile.html_url ?? "",
        type: githubProfile.type ?? "User",
      };

      try {
        await prisma.githubUser.upsert({
          where: {
            githubId: data.githubId,
          },
          update: {
            ...data,
            updatedAt: now,
          },
          create: {
            ...data,
            createdAt: now,
            updatedAt: now,
          },
        });
      } catch (error: unknown) {
        if (
          typeof error === "object" &&
          error !== null &&
          "code" in error &&
          error.code === "P2002"
        ) {
          await prisma.githubUser.update({
            where: {
              login: data.login,
            },
            data: {
              ...data,
              updatedAt: now,
            },
          });
        } else {
          throw error;
        }
      }

      return true;
    },
  },
};
