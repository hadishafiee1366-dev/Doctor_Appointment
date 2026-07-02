import Image from "next/image";
import Link from "next/link"; // اضافه شدن Link
import { FiStar, FiMapPin } from "react-icons/fi";

interface DoctorCardProps {
  id: number; // اضافه شدن id به پراپ‌ها
  name: string;
  specialty: string;
  rating: string;
  reviews: string;
  city: string;
  imageUrl: string;
}

export default function DoctorCard({
  id,
  name,
  specialty,
  rating,
  reviews,
  city,
  imageUrl,
}: DoctorCardProps) {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex flex-col items-center transition-shadow hover:shadow-md">
      {/* عکس پزشک */}
      <div className="relative w-24 h-24 mb-4 rounded-full overflow-hidden bg-gray-100">
        <Image src={imageUrl} alt={name} fill className="object-cover" />
      </div>

      {/* نام و تخصص */}
      <h3 className="text-lg font-bold text-gray-900 mb-1">{name}</h3>
      <p className="text-sm text-gray-500 mb-4">{specialty}</p>

      {/* امتیاز و شهر */}
      <div className="w-full flex items-center justify-between text-sm text-gray-600 mb-5 px-2">
        <div className="flex items-center gap-1">
          <FiStar className="text-yellow-400 fill-yellow-400" />
          <span className="font-medium text-gray-800">{rating}</span>
          <span className="text-xs text-gray-400">({reviews} نظر)</span>
        </div>
        <div className="flex items-center gap-1">
          <FiMapPin className="text-gray-400" />
          <span>{city}</span>
        </div>
      </div>

      {/* لینک شدن دکمه دریافت نوبت به صفحه پروفایل */}
      <Link href={`/doctor/${id}`} className="w-full">
        <button className="w-full py-2.5 rounded-xl border border-blue-600 text-blue-600 font-medium text-sm transition-colors hover:bg-blue-50">
          مشاهده و دریافت نوبت
        </button>
      </Link>
    </div>
  );
}
