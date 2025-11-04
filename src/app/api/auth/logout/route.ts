import { NextResponse } from "next/server";

export async function POST() {
  try {
    // Create a JSON response indicating success and clear the auth cookie.
    const response = NextResponse.json({ success: true });

    // Clear the auth token cookie by setting it expired
    response.cookies.set({
      name: "token",
      value: "",
      path: "/",
      expires: new Date(0),
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
    });

    return response;
  } catch (error) {
    console.error("Logout error:", error);
    return NextResponse.json(
      { success: false, message: "Internal Server Error" },
      { status: 500 }
    );
  }
}
