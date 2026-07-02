import "dotenv/config";

import dbConnect from "../lib/db";
import User from "../models/User";
import Doctor from "../models/Doctor";
import { mockDoctors } from "../lib/doctors";

function faToEnNumber(value: string) {
  return value
    .replace(/[۰-۹]/g, (d) => "۰۱۲۳۴۵۶۷۸۹".indexOf(d).toString())
    .replace("٫", ".")
    .replace("،", ".");
}

async function seed() {
  try {
    await dbConnect();

    console.log("شروع انتقال پزشکان...");

    for (const item of mockDoctors) {

      //---------------------------------------
      // پیدا کردن یا ساخت User
      //---------------------------------------

      let user = await User.findOne({
        fullName: item.name,
        role: "doctor",
      });

      if (!user) {
        user = await User.create({
          fullName: item.name,

          firstName: item.name.split(" ")[1] || "",

          lastName: item.name.split(" ").slice(2).join(" "),

          mobile:
            "09" +
            Math.floor(
              100000000 + Math.random() * 900000000
            ).toString(),

          role: "doctor",

          isProfileComplete: true,
        });

        console.log("User ساخته شد:", item.name);
      }

      //---------------------------------------
      // ساخت یا بروزرسانی Doctor
      //---------------------------------------

      await Doctor.findOneAndUpdate(
        {
          medicalSystemNumber: item.medicalCode,
        },
        {
          userId: user._id,

          medicalSystemNumber: item.medicalCode,

          specialty: item.specialty,

          biography: item.about,

          image: item.image,

          location: item.location,

          fullAddress: item.fullAddress,

          phone: item.phone,

          rating: parseFloat(
            faToEnNumber(item.rating)
          ),

          reviews: parseInt(
            faToEnNumber(item.reviews).replace(/\D/g, "")
          ),

          gender: item.gender,

          hasOnline: item.hasOnline,

          isAvailable: item.isAvailable,

          firstAvailableDate: item.firstAvailableDate,

          workingHours: [],

          availableSlots: item.schedule
            ? item.schedule.flatMap((day) =>
                day.slots.map((slot) => ({
                  date: day.date,
                  time: slot.time,
                  isBooked: !slot.isAvailable,
                }))
              )
            : [],
        },
        {
          upsert: true,
          new: true,
        }
      );

      console.log(item.name + " منتقل شد.");
    }

    console.log("==================================");
    console.log("انتقال اطلاعات پزشکان با موفقیت انجام شد.");
    console.log("==================================");

    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

seed();