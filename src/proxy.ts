import { NextResponse } from "next/server";
import { auth } from "@/auth";

const authPages = ["/login", "/register"];

export default auth((req) => {
    const { nextUrl } = req;
    const loggedIn = !!req.auth;
    const isAuthPage = authPages.includes(nextUrl.pathname);
    const isDashboard = nextUrl.pathname.startsWith("/dashboard");

    if (!loggedIn && isDashboard) {
        return NextResponse.redirect(new URL("/login", nextUrl));
    }

    if (loggedIn && isAuthPage) {
        return NextResponse.redirect(new URL("/dashboard", nextUrl));
    }

    return NextResponse.next();
});

export const config = {
    matcher: ["/dashboard/:path*", "/login", "/register"],
};
