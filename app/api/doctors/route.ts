import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import Doctor from "@/models/Doctor";
import User from "@/models/User";

export async function GET() {
  try {
    await dbConnect();

    const doctors = await Doctor.find({})
      .populate({
        path: "userId",
        model: User,
        select: "fullName firstName lastName",
      })
      .lean();

    const result = doctors.map((doctor: any) => ({
      id: doctor._id,

      name: doctor.userId?.fullName || "",

      specialty: doctor.specialty,

      rating: doctor.rating?.toString() || "0",

      reviews: `(${doctor.reviews || 0} نظر)`,

      location: doctor.location,

      image: doctor.image,

      gender: doctor.gender,

      isAvailable: doctor.isAvailable,

      hasOnline: doctor.hasOnline,

      medicalCode: doctor.medicalSystemNumber,

      about: doctor.biography,

      fullAddress: doctor.fullAddress,

      phone: doctor.phone,

      firstAvailableDate: doctor.firstAvailableDate,

      schedule:
        doctor.availableSlots?.reduce(
          (acc: any[], slot: any) => {
            let day = acc.find((d) => d.date === slot.date);

            if (!day) {
              day = {
                date: slot.date,
                slots: [],
              };

              acc.push(day);
            }

            day.slots.push({
              time: slot.time,
              isAvailable: !slot.isBooked,
            });

            return acc;
          },
          []
        ) || [],
    }));
console.log("Doctor API Result:");
console.dir(result, { depth: null });
    return NextResponse.json(result);
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "خطا در دریافت پزشکان" },
      { status: 500 }
    );
  }
}