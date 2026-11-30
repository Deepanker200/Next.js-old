import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export async function proxy(request: NextRequest) {
    const auth = request.cookies.get("auth")?.value;

    if (auth !== "true" && request.nextUrl.pathname.startsWith("/auth-dashboard")) {
        return NextResponse.redirect(new URL("/login", request.url));   //It creates new URL and replace it
    }

    return NextResponse.next();
}


export const config = {
    matcher: ["/auth-dashboard/:path*"]
}

