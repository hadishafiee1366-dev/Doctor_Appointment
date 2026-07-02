import React from 'react';

export default function WhyUs() {
  const features = [
    {
      id: 1,
      title: "مدیریت و تغییر نوبت ها به راحتی",
      description: "توانایی لغو، تغییر و مدیریت نوبت ها به راحتی",
      icon: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#1A1A1A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <rect x="4" y="4" width="16" height="16" rx="4" />
          <path d="M9 4v16" />
          <path d="M15 4v16" />
          <circle cx="9" cy="11" r="1.5" fill="#1A1A1A" />
          <circle cx="15" cy="14" r="1.5" fill="#1A1A1A" />
        </svg>
      ),
    },
    {
      id: 2,
      title: "اطمینان از انتخاب مجرب‌ترین پزشکان",
      description: "بهترین پزشکان را با توجه به نظرات کاربران انتخاب کنید",
      icon: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#1A1A1A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          <line x1="9" y1="10" x2="15" y2="10" />
          <line x1="9" y1="14" x2="15" y2="14" />
        </svg>
      ),
    },
    {
      id: 3,
      title: "دسترسی ۲۴ ساعته به پزشکان",
      description: "در هر زمانی میتوانید نوبت خود را رزرو کنید",
      icon: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#1A1A1A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <polyline points="12 6 12 12 16 14" />
        </svg>
      ),
    }
  ];

  return (
    <section className="w-full max-w-[1440px] mx-auto px-4 md:px-8 lg:px-16 py-8 pb-20">
      {/* عنوان بخش */}
      <h2 className="text-2xl md:text-3xl font-black text-[#1A1A1A] text-right mb-8">
        چرا دکتر رزرو؟
      </h2>

      {/* چیدمان کارت‌ها */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" dir="rtl">
        {features.map((feature) => (
          <div 
            key={feature.id} 
            className="flex items-center justify-start gap-4 p-6 bg-white border border-[#E5E7EB] rounded-[16px] hover:shadow-sm transition-all duration-300"
          >
            {/* آیکون */}
            <div className="flex-shrink-0 text-[#1A1A1A]">
              {feature.icon}
            </div>
            
            {/* متون */}
            <div className="flex flex-col gap-1.5 text-right">
              <h4 className="text-base md:text-lg font-bold text-[#1A1A1A]">
                {feature.title}
              </h4>
              <p className="text-xs md:text-[13px] text-[#666666] leading-relaxed">
                {feature.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
