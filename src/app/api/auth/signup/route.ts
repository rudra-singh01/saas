import dbConnect from "@/database/DbConnect/db.config";
import gymModel from "@/database/models/Gym.model";
import { NextResponse } from "next/server";
import bcryptjs from "bcryptjs";
import jwt from "jsonwebtoken";
import { cookies } from "next/headers";

export async function POST(request: Request) {
  try {
    await dbConnect();
    const { name, email, password, address, phone } = await request.json();
    const ExistingGymOwner = await gymModel.findOne({ email });
    if (ExistingGymOwner) {
      return NextResponse.json(
        { message: "Gym owner already exists" },
        { status: 400 }
      );
    }
    const hashedPassword = await bcryptjs.hash(password, 10);
    const gymOwner = await gymModel.create({
      name,
      email,
      password: hashedPassword,
      address,
      phone,
    });
    const token = jwt.sign({ id: gymOwner._id }, process.env.JWT_SECRET as string, {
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
      { message: "Gym owner created successfully", gymOwner },
      { status: 201 }
    );
} catch (error) {
    console.error("Error signing up:", error);
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 }
    );
  }
}
