import User from "@/models/User";
import dbConnect from "@/lib/db";
import Doctor from "@/models/Doctor";
import PopularDoctorsClient from "./PopularDoctorsClient";

export default async function PopularDoctors() {
  await dbConnect();

  const doctors = await Doctor.find()
  .sort({ reviews: -1 })
  .limit(8)
  .lean();

const doctorsData = await Promise.all(
  doctors.map(async (doctor: any) => {
    const user = await User.findById(doctor.userId).lean();

    return {
      id: doctor._id.toString(),
      name:
        user?.fullName ||
        `${user?.firstName ?? ""} ${user?.lastName ?? ""}`.trim(),
      specialty: doctor.specialty,
      rating: doctor.rating,
      reviews: doctor.reviews,
      location: doctor.location,
      gender: doctor.gender,
      image: doctor.image,
    };
  })
);

  return <PopularDoctorsClient doctors={doctorsData} />;
}