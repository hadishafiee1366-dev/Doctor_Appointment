'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useRef } from 'react';

// تایپ اسکریپت برای ساختار داده پزشکان
interface Doctor {
  id: number;
  name: string;
  specialty: string;
  rating: string;
  reviews: string;
  location: string;
  image: string;
  gender?: string;

}

interface PopularDoctorsClientProps {
  doctors: Doctor[];
}

export default function PopularDoctorsClient({
  doctors,
}: PopularDoctorsClientProps) {

  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // تابع برای اسکرول کردن لیست با دکمه
  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = 350; // مقدار اسکرول با هر کلیک
      scrollContainerRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section className="container mx-auto px-4 py-12">
      {/* هدر بخش */}
      <div className="flex justify-between items-center mb-8">
        <div className="flex items-center gap-2">
          <h2 className="text-xl md:text-2xl font-bold text-gray-800">
            محبوب‌ترین پزشکان
          </h2>
          <span className="hidden md:inline text-sm md:text-base text-gray-500">
            (بر اساس تعداد نوبت‌های رزرو شده)
          </span>
        </div>
        <button className="flex items-center gap-1 text-sm font-medium text-gray-500 hover:text-blue-600 transition-colors">
          مشاهده همه
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
          </svg>
        </button>
      </div>

      {/* کانتینر اسلایدر و کارت‌ها */}
      <div className="relative group">
        
        {/* دکمه اسکرول به راست (در صورت نیاز) */}
        <button 
          onClick={() => scroll('right')}
          className="absolute right-0 top-1/2 -translate-y-1/2 z-10 translate-x-1/2 bg-white rounded-full p-2 shadow-lg border border-gray-100 text-gray-600 hover:text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity hidden md:flex"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
          </svg>
        </button>

        {/* لیست کارت‌ها */}
        <div 
          ref={scrollContainerRef}
          className="flex overflow-x-auto gap-6 snap-x snap-mandatory no-scrollbar pb-4"
        >
          {doctors.map((doctor) => (
            <div 
              key={doctor.id} 
              className="min-w-[280px] md:min-w-[300px] flex-shrink-0 bg-white rounded-2xl border border-gray-100 overflow-hidden snap-start shadow-sm hover:shadow-md transition-shadow"
            >
              {/* تصویر پزشک */}
              <div className="bg-gray-100 relative h-56 w-full">
                <Image
  src={
  doctor.image?.trim()
    ? doctor.image
    : doctor.gender === "زن"
      ? "/images/doctors/female.png"
      : "/images/doctors/male.png"
}
  alt={doctor.name}
  fill
  className="object-cover object-top"
/>
              </div>

              {/* اطلاعات پزشک */}
              <div className="p-4 flex flex-col gap-3">
                {/* نام و امتیاز */}
                <div className="flex justify-between items-start">
                  <h3 className="font-bold text-gray-800 text-lg">{doctor.name}</h3>
                  <div className="flex items-center gap-1 text-sm dir-ltr">
                    <span className="text-gray-400 text-xs">{doctor.reviews}</span>
                    <span className="font-bold text-yellow-500">{doctor.rating}</span>
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 text-yellow-500">
                      <path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.006z" clipRule="evenodd" />
                    </svg>
                  </div>
                </div>

                {/* تخصص و موقعیت مکانی */}
                <div className="flex justify-between items-center text-sm text-gray-500 mt-1">
                  <span>{doctor.specialty}</span>
                  <div className="flex items-center gap-1">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                    </svg>
                    <span>{doctor.location}</span>
                  </div>
                </div>

                                {/* دکمه رزرو نوبت */}
                <Link href={`/doctor/${doctor.id}`} className="w-full mt-2">
                  <button className="w-full py-2.5 text-blue-600 font-bold border-2 border-blue-600 rounded-xl hover:bg-blue-50 transition-colors">
                    دریافت نوبت
                  </button>
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* دکمه اسکرول به چپ */}
        <button 
          onClick={() => scroll('left')}
          className="absolute left-0 top-1/2 -translate-y-1/2 z-10 -translate-x-4 bg-white rounded-full p-2.5 shadow-[0_4px_12px_rgba(0,0,0,0.1)] border border-gray-100 text-gray-600 hover:text-blue-600 transition-colors hidden md:flex"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
          </svg>
        </button>

      </div>
    </section>
  );
}
