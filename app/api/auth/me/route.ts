import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { jwtVerify } from "jose";
import connectToDatabase from "@/lib/mongodb";
import User from "@/models/User";

const JWT_SECRET = new TextEncoder().encode(
  process.env.JWT_SECRET || "fallback_secret_key_change_me"
);

export async function GET() {
  try {
    const cookieStore = await cookies();

    const token = cookieStore.get("auth_token")?.value;

    if (!token) {
      return NextResponse.json(
        { authenticated: false },
        { status: 401 }
      );
    }

    const { payload } = await jwtVerify(token, JWT_SECRET);

    await connectToDatabase();

    const user = await User.findById(payload.userId);

    if (!user) {
      return NextResponse.json(
        { authenticated: false },
        { status: 401 }
      );
    }

    return NextResponse.json({
      authenticated: true,

      user: {
        id: user._id.toString(),

        mobile: user.mobile,

        role: user.role,

        isProfileComplete: user.isProfileComplete,

        firstName: user.firstName,

        lastName: user.lastName,

        fullName: user.fullName,

        displayName:
          user.fullName && user.fullName.trim() !== ""
            ? user.fullName
            : user.mobile,
      },
    });
  } catch {
    return NextResponse.json(
      { authenticated: false },
      { status: 401 }
    );
  }
}