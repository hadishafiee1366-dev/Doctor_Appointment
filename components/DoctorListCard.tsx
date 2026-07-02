import Image from 'next/image';
import Link from 'next/link';

export default function DoctorListCard({ doctor }: { doctor: any }) {
  return (
    <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow flex flex-col md:flex-row justify-between gap-4">
      
      {/* بخش راست: تصویر و اطلاعات اصلی */}
      <div className="flex gap-4 items-start">
        <div className="relative w-24 h-24 rounded-full overflow-hidden bg-gray-50 shrink-0">
          <Image src={doctor.image} alt={doctor.name} fill className="object-cover" />
        </div>
        
        <div className="flex flex-col gap-1">
          <h3 className="font-bold text-gray-800 text-lg">{doctor.name}</h3>
          <p className="text-sm text-gray-500">{doctor.specialty}</p>
          
          {/* امتیاز */}
          <div className="flex items-center gap-1 text-sm my-1">
            <span className="text-yellow-400">★★★★★</span>
            <span className="text-gray-400 text-xs">(۱۲۰ نظر)</span>
          </div>

          {/* آدرس و نوبت */}
          <div className="flex flex-col gap-2 mt-2 text-sm text-gray-600">
            <div className="flex items-start gap-2">
              <svg className="w-5 h-5 text-gray-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
              <span>{doctor.fullAddress || doctor.location}</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-gray-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
              <span>
                {doctor.isAvailable && doctor.firstAvailableDate ? (
                  <>اولین نوبت در دسترس: <strong>{doctor.firstAvailableDate}</strong></>
                ) : (
                  <span className="text-red-500">نوبت خالی ندارد</span>
                )}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* بخش چپ: کد نظام پزشکی و دکمه‌ها */}
      <div className="flex flex-col justify-between items-end min-w-[200px]">
        <div className="flex items-center gap-1 text-sm text-gray-600 bg-gray-50 px-3 py-1 rounded-full">
          <svg className="w-4 h-4 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
          کد نظام پزشکی: {doctor.medicalCode}
        </div>
        
        <div className="flex items-center gap-3 w-full mt-6 md:mt-0">
          <Link href={`/doctor/${doctor.id}`} className="flex-1 text-center py-2.5 px-4 text-sm font-medium text-gray-600 border border-gray-200 rounded-xl hover:bg-gray-50 transition">
            مشاهده پروفایل
          </Link>
          <Link href={`/doctor/${doctor.id}`} className="flex-1 text-center py-2.5 px-4 text-sm font-medium text-white bg-blue-600 rounded-xl hover:bg-blue-700 transition flex items-center justify-center gap-2">
            رزرو نوبت
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
          </Link>
        </div>
      </div>

    </div>
  );
}
