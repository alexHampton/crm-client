import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import Google from "next-auth/providers/google";
import { MongoDBAdapter } from "@auth/mongodb-adapter";
import { z } from "zod";
import bcrypt from "bcryptjs";
import clientPromise from "@/lib/mongodb";

type AppRole = "admin" | "manager" | "sales_rep" | "viewer";
type AnyProvider = ReturnType<typeof Credentials> | ReturnType<typeof Google>;

const loginSchema = z.object({
    email: z.string().email(),
    password: z.string().min(1),
});

const providers: AnyProvider[] = [
    Credentials({
        name: "Credentials",
        credentials: {
            email: { label: "Email", type: "email" },
            password: { label: "Password", type: "password" },
        },
        async authorize(credentials) {
            const parsed = loginSchema.safeParse(credentials);
            if (!parsed.success) return null;

            const client = await clientPromise;
            const db = client.db();
            const user = await db.collection("users").findOne({
                email: parsed.data.email.toLowerCase(),
                isActive: true,
            });

            if (!user?.passwordHash) return null;

            const valid = await bcrypt.compare(parsed.data.password, String(user.passwordHash));
            if (!valid) return null;

            return {
                id: String(user._id),
                name: String(user.name || "Unknown"),
                email: String(user.email),
                role: (user.role as AppRole) || "sales_rep",
            };
        },
    }),
];

if (process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET) {
    providers.push(
        Google({
            clientId: process.env.GOOGLE_CLIENT_ID,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET,
        })
    );
}

export const { handlers, auth, signIn, signOut } = NextAuth({
    adapter: MongoDBAdapter(clientPromise),
    session: { strategy: "jwt" },
    providers,
    pages: {
        signIn: "/login",
    },
    callbacks: {
        async jwt({ token, user }) {
            if (user) token.role = user.role;
            return token;
        },
        async session({ session, token }) {
            if (session.user) {
                session.user.id = String(token.sub);
                session.user.role = (token.role as AppRole) || "sales_rep";
            }
            return session;
        },
    },
});
