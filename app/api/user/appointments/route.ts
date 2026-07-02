import { NextResponse } from "next/server";
import connectToDatabase from "@/lib/db";
import Appointment from "@/models/Appointment";
import { getAuthUser } from "@/lib/getAuthUser";

export async function GET(req: Request) {
  try {
    const user = getAuthUser(req);

    if (!user) {
      return NextResponse.json(
        { message: "Unauthorized" },
        { status: 401 }
      );
    }

    await connectToDatabase();

    const appointments = await Appointment.find({
      userId: user.userId,
    })
      .populate("doctorId")
      .sort({ createdAt: -1 });

    return NextResponse.json(appointments);
  } catch {
    return NextResponse.json(
      { message: "Server Error" },
      { status: 500 }
    );
  }
}