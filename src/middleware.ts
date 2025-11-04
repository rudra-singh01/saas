import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { jwtVerify } from "jose";

// Convert secret string into a Uint8Array for jose
const secret = new TextEncoder().encode(process.env.JWT_SECRET!);

export async function middleware(req: NextRequest) {
  const token = req.cookies.get("token")?.value;

  if (!token) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  try {
    // ✅ Verify token using jose (Edge runtime compatible)
    const { payload } = await jwtVerify(token, secret);

    // Attach gymId (decoded.id) to headers for downstream API routes
    const requestHeaders = new Headers(req.headers);
    requestHeaders.set("x-gym-id", payload.id as string);

    // Continue request
    return NextResponse.next({
      request: { headers: requestHeaders },
    });
  } catch (error) {
    console.error("JWT verification failed:", error);
    return NextResponse.json({ message: "Invalid or expired token" }, { status: 403 });
  }
}

export const config = {
  matcher: [
    "/api/membership/create",
    "/api/membership/get-all-plans",
    "/api/membership/update",
    "/api/membership/delete",
    "/api/member/create",
    "/api/member/get-all-members",
    "/api/member/delete",
    "/api/member/update",
    "/api/membership/payment",
    "/api/member/all-not-paid-member",
    "/api/member/search",
    "/api/member/all-panding-user",
    "/",
    "/dashboard",
    "/members",
    "/membership-plans",
    "/fee-status"
  ], // protected routes
};
