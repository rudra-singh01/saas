import dbConnect from "@/database/DbConnect/db.config";
import gymModel from "@/database/models/Gym.model";
import { NextResponse } from "next/server";
import bcryptjs from "bcryptjs";
import { cookies } from "next/headers";
import jwt from "jsonwebtoken";

export async function POST(request: Request) {
  try {
    await dbConnect();
    const { email, password } = await request.json();
    const user = await gymModel.findOne({  email: email  });
    if (!user) {
      return NextResponse.json(
        {
          message: "please create an account to login or check the credentials",
        },
        { status: 404 }
      );
    }
    const isMatched = bcryptjs.compare(password, user.password);
    if (!isMatched) {
      return NextResponse.json(
        { message: "Invalid credentials" },
        { status: 401 }
      );
    }
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET as string, {
      expiresIn: "1d",
    });
    const cookieStore = await cookies();

    cookieStore.set("token", token, {
      httpOnly: true,
      //   secure: process.env.NODE_ENV === "production",
      maxAge: 60 * 60 * 24,
      sameSite: "strict",
    });
    return NextResponse.json(
      { message: "Login successful", user },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error signing up:", error);
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 }
    );
  }
}
