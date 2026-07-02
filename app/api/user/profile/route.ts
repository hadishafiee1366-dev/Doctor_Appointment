import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { jwtVerify, SignJWT } from "jose";
import connectToDatabase from "@/lib/mongodb";
import User from "@/models/User";

const JWT_SECRET = new TextEncoder().encode(
  process.env.JWT_SECRET || "fallback_secret_key_change_me"
);

export async function PUT(request: Request) {
  try {

    const cookieStore = await cookies();

    const token = cookieStore.get("auth_token")?.value;

    if (!token) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const { payload } = await jwtVerify(token, JWT_SECRET);

    await connectToDatabase();

    const user = await User.findById(payload.userId);
    // اگر کاربر هنوز نامی وارد نکرده باشد، شماره موبایل نام نمایشی اوست
     const displayName =
  user.fullName?.trim() || user.mobile;
    if (!user) {
      return NextResponse.json(
        { error: "User not found" },
        { status: 404 }
      );
    }

    const body = await request.json();

    const {
      firstName,
      lastName,
      nationalCode,
      gender,
      birthDate,
    } = body;

    user.firstName = firstName ?? user.firstName;

    user.lastName = lastName ?? user.lastName;

    user.fullName = `${firstName} ${lastName}`.trim();

    user.nationalCode = nationalCode ?? user.nationalCode;

    user.gender = gender ?? user.gender;

    user.birthDate = birthDate ?? user.birthDate;

    user.isProfileComplete = true;

    await user.save();

    const newToken = await new SignJWT({
  userId: user._id.toString(),
  mobile: user.mobile,
  role: user.role,
  isProfileComplete: true,
  fullName: user.fullName,
  displayName,
})
      .setProtectedHeader({ alg: "HS256" })
      .setExpirationTime("7d")
      .sign(JWT_SECRET);

    cookieStore.set({
      name: "auth_token",
      value: newToken,
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });

    return NextResponse.json({
  success: true,
  user,
  displayName,
});

  } catch {

    return NextResponse.json(
      { error: "Server Error" },
      { status: 500 }
    );

  }
}