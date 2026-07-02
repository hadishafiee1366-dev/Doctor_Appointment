// مسیر فایل: app/doctor/[id]/page.tsx
import User from "@/models/User";
import Image from 'next/image';
import { notFound } from 'next/navigation';
import dbConnect from "@/lib/db";
import Doctor from "@/models/Doctor";
import { FiStar, FiMapPin, FiPhone, FiInfo, FiAward } from 'react-icons/fi';
import BookingWidget from '@/components/BookingWidget'; // اضافه شدن ایمپورت ویجت

// ۱. اصلاح تایپ params به Promise (مخصوص Next.js 15 به بالا)
interface DoctorProfileProps {
  params: Promise<{
    id: string;
  }>;
}

// ۲. اضافه شدن async/await برای متادیتا
export async function generateMetadata({ params }: DoctorProfileProps) {
  const resolvedParams = await params; // باز کردن Promise
  await dbConnect();
   const doctor = await Doctor.findById(resolvedParams.id).lean();

if (!doctor) {
  return { title: "پزشک یافت نشد" };
}

const user = await User.findById(doctor.userId).lean();

const doctorName =
  user?.fullName ||
  `${user?.firstName ?? ""} ${user?.lastName ?? ""}`.trim();

return {
  title: `${doctorName} | ${doctor.specialty} - دکتر رزرو`,
  description: `رزرو نوبت آنلاین و مشاهده اطلاعات ${doctorName}، ${doctor.specialty} در ${doctor.location}.`,
};
}

// ۳. اضافه شدن async/await برای کامپوننت اصلی صفحه
export default async function DoctorProfilePage({
  params,
}: DoctorProfileProps) {
  const resolvedParams = await params;

  await dbConnect();

  const doctor = await Doctor.findById(resolvedParams.id).lean();
  const user = await User.findById(doctor?.userId).lean();
  

  if (!doctor) {
    notFound();
  }

  const doctorData = {
    id: doctor._id.toString(),
    name:
  user?.fullName ||
  `${user?.firstName ?? ""} ${user?.lastName ?? ""}`.trim(),
    specialty: doctor.specialty,
    image:
  doctor.image?.trim()
    ? doctor.image
    : doctor.gender === "زن"
      ? "/images/doctors/female.png"
      : "/images/doctors/male.png",
    location: doctor.location,
    fullAddress: doctor.fullAddress,
    phone: doctor.phone,
    rating: doctor.rating,
    reviews: doctor.reviews,
    about: doctor.biography,
    medicalCode: doctor.medicalSystemNumber,
    schedule: doctor.availableSlots?.map((slot: any) => ({
  ...slot,
  _id: slot._id.toString(),
})),
    firstAvailableDate: doctor.firstAvailableDate,
  };

  return (
    <div className="min-h-screen bg-gray-50/50 py-8">
      <div className="container mx-auto px-4 max-w-6xl">
        
        {/* مسیرنما (Breadcrumb) */}
        <div className="text-sm text-gray-500 mb-6 flex items-center gap-2">
          <span>خانه</span>
          <span>/</span>
          <span>پزشکان {doctorData.location}</span>
          <span>/</span>
          <span className="text-gray-800 font-medium">{doctorData.name}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          
          {/* ستون راست: اطلاعات اصلی پزشک */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* کارت هدر (عکس و مشخصات اولیه) */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex flex-col sm:flex-row gap-6 items-start sm:items-center">
              <div className="relative w-32 h-32 rounded-2xl overflow-hidden bg-gray-100 shrink-0">
                <Image 
                  src={doctorData.image} 
                  alt={doctorData.name} 
                  fill 
                  className="object-cover object-top"
                />
              </div>
              <div className="flex-1">
                <h1 className="text-2xl font-bold text-gray-900 mb-2">{doctorData.name}</h1>
                <p className="text-blue-600 font-medium mb-4">{doctorData.specialty}</p>
                
                <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                  <div className="flex items-center gap-1.5">
                    <FiAward className="text-gray-400" />
                    <span>شماره نظام پزشکی: {doctorData.medicalCode || 'ثبت نشده'}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <FiMapPin className="text-gray-400" />
                    <span>{doctorData.location}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <FiStar className="text-yellow-400 fill-yellow-400" />
                    <span className="font-medium text-gray-800">{doctorData.rating}</span>
                    <span className="text-gray-400">{doctorData.reviews}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* بخش درباره پزشک */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-center gap-2 mb-4 text-gray-800">
                <FiInfo className="text-blue-600 text-xl" />
                <h2 className="text-lg font-bold">درباره پزشک</h2>
              </div>
              <p className="text-gray-600 leading-8 text-sm md:text-base text-justify">
                {doctorData.about || 'اطلاعاتی برای این پزشک ثبت نشده است.'}
              </p>
            </div>

            {/* بخش آدرس و اطلاعات تماس مطب */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-center gap-2 mb-6 text-gray-800">
                <FiMapPin className="text-blue-600 text-xl" />
                <h2 className="text-lg font-bold">آدرس و اطلاعات تماس</h2>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="bg-gray-50 p-2 rounded-lg text-gray-500 shrink-0">
                    <FiMapPin className="text-lg" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800 mb-1">آدرس مطب</h3>
                    <p className="text-gray-600 text-sm leading-6">
                      {doctorData.fullAddress || 'آدرس دقیق ثبت نشده است.'}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="bg-gray-50 p-2 rounded-lg text-gray-500 shrink-0">
                    <FiPhone className="text-lg" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800 mb-1">شماره تماس</h3>
                    <p className="text-gray-600 text-sm dir-ltr text-right">
                      {doctorData.phone || 'شماره‌ای ثبت نشده است.'}
                    </p>
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* ستون چپ: باکس رزرو نوبت (Sticky) */}
          <div className="lg:col-span-1">
            {/* جایگزینی کامل با کامپوننت ویجت رزرو - پاس دادن مقادیر برنامه زمانی */}
            <BookingWidget
              price={150000}
              schedule={doctorData.schedule}
               firstAvailableDate={doctorData.firstAvailableDate}
             />
          </div>

        </div>
      </div>
    </div>
  );
}
