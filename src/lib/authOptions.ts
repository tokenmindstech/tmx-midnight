import { NextAuthOptions } from "next-auth";
import CredentialProvider from "next-auth/providers/credentials";

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialProvider({
      name: "Credentials",
      credentials: {
        email: {},
        password: {},
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null;
        const { email, password } = credentials;

        // For simplicity
        if (email === "demo@tokenminds.co" && password === "password") {
          console.log("matched");

          return {
            name: "TokenMinds",
            email: "demo@tokenminds.co",
            id: "1",
          };
        }

        return null;
      },
    }),
  ],

  callbacks: {
    async jwt({ token, user }) {
      if (user) return { ...token, ...user };

      return token;
    },
    async session({ token, session }) {
      if (session) {
        return session;
      }
      if (token) {
        return {
          user: token.user,
          expires: token.expires,
        };
      }

      return session;
    },
  },
};
