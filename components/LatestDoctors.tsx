import User from "@/models/User";
import dbConnect from "@/lib/db";
import Doctor from "@/models/Doctor";
import Link from "next/link";
import DoctorCard from "./DoctorCard";

export default async function LatestDoctors() {

  await dbConnect();

  const doctors = await Doctor.find()
  .sort({ createdAt: -1 })
  .limit(4)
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
      city: doctor.location,
      imageUrl: doctor.image,
    };
  })
);

  return (
    <section className="py-12 bg-gray-50">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* هدر بخش */}
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-gray-900">جدیدترین پزشک‌ها</h2>
          <Link
            href="/doctors"
            className="text-sm font-medium text-blue-600 hover:text-blue-700 transition-colors"
          >
            مشاهده همه ←
          </Link>
        </div>

        {/* گرید کارت‌ها (حاشیه خط‌چین آبی کل بخش در صورت نیاز اینجا اعمال می‌شود) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 p-6 border-2 border-dashed border-blue-200 rounded-3xl bg-white/50">
          {doctorsData.map((doctor) => (
  <DoctorCard
    key={doctor.id}
    id={doctor.id}
    name={doctor.name}
    specialty={doctor.specialty}
    rating={doctor.rating}
    reviews={doctor.reviews}
    city={doctor.city}
    imageUrl={doctor.imageUrl}
  />
))}
        </div>
      </div>
    </section>
  );
}
