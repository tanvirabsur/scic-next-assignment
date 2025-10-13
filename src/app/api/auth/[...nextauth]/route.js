// pages/api/auth/[...nextauth].js
import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

const BACKEND_URL = process.env.BACKEND_URL || "http://localhost:5000";

export const authOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        console.log(credentials);
        if (!credentials?.email || !credentials?.password) return null;
        try {
          // call your existing backend login endpoint
          const res = await fetch(`${BACKEND_URL}/api/auth/login`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email: credentials.email, password: credentials.password }),
          });

          if (!res.ok) {
            // login failed on backend
            return null;
          }

          const body = await res.json();

          // expected backend response: { user: { id, name, email, ... }, token: 'jwt-or-access-token' }
          const user = body.user || body;
          const token = body.token || body.accessToken || null;

          if (!user) return null;

          // include token on returned user object so it can be stored in JWT
          return { id: user.id || user._id || user.userId, name: user.name || user.fullName, email: user.email, accessToken: token };
        } catch (err) {
          console.error("NextAuth authorize error:", err);
          return null;
        }
      },
    }),
  ],
  session: { strategy: "jwt" },
  callbacks: {
    async jwt({ token, user }) {
      // first sign in, persist user and token
      if (user) {
        token.user = { id: user.id, name: user.name, email: user.email };
        if (user.accessToken) token.accessToken = user.accessToken;
      }
      return token;
    },
    async session({ session, token }) {
      // expose token and user on session
      session.user = token.user || session.user;
      session.accessToken = token.accessToken;
      return session;
    },
  },
  secret: process.env.NEXTAUTH_SECRET,
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
