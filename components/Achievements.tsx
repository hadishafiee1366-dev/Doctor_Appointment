// components/Achievements.tsx
import React from 'react';

export default function Achievements() {
  // آرایه‌ای از داده‌های دستاوردها برای جلوگیری از تکرار کد و مدیریت آسان‌تر
  const stats = [
    { id: 1, value: '+۵ هزار', label: 'پزشک در سیستم' },
    { id: 2, value: '+۳ هزار', label: 'کلینیک فعال' },
    { id: 3, value: '+۵۰۰ هزار', label: 'نوبت ثبت‌شده' },
    { id: 4, value: '+۲ هزار', label: 'متخصص تایید شده' },
    { id: 5, value: '+۱۰۰ هزار', label: 'کاربر فعال' },
  ];

  return (
    <section className="w-full max-w-[1440px] mx-auto px-4 md:px-8 lg:px-16 py-12 md:py-16 relative" dir="rtl">
      
      {/* عنوان بخش */}
      <div className="mb-10 relative">
        <h2 className="text-2xl md:text-[28px] lg:text-[32px] font-black text-[#1A1A1A] text-right">
          افتخارات و دستاوردهای ما
        </h2>
        {/* یک پترن نقطه‌ای تزئینی ساده برای شبیه‌سازی طرح فیگما در پس‌زمینه عنوان */}
        <div 
          className="absolute -top-6 -right-6 w-24 h-24 -z-10 opacity-40 pointer-events-none hidden md:block"
          style={{
            backgroundImage: 'radial-gradient(#E5E7EB 2px, transparent 2px)',
            backgroundSize: '12px 12px'
          }}
        ></div>
      </div>

      {/* گرید کارت‌های آمار */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6">
        {stats.map((stat) => (
          <div 
            key={stat.id}
            className="bg-white border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.04)] rounded-2xl p-6 md:p-8 flex flex-col items-center justify-center gap-3 transition-transform hover:-translate-y-1 duration-300"
          >
            <span className="text-xl md:text-2xl lg:text-[26px] font-black text-[#1A1A1A]">
              {stat.value}
            </span>
            <span className="text-sm md:text-base text-[#6B7280] font-medium text-center">
              {stat.label}
            </span>
          </div>
        ))}
      </div>

    </section>
  );
}
