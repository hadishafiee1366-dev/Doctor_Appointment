import React from 'react';

export default function ContactUsPage() {
  return (
    <main className="min-h-screen bg-white py-12 md:py-20">
      <section className="w-full max-w-[1200px] mx-auto px-4 md:px-8 lg:px-16" dir="rtl">
        
        {/* عنوان بخش همراه با پترن نقطه‌ای پس‌زمینه */}
        <div className="relative mb-8 md:mb-12 inline-block">
          {/* پترن نقطه‌ای */}
          <div className="absolute -top-6 -right-6 w-24 h-24 bg-[radial-gradient(#E5E7EB_2px,transparent_2px)] [background-size:12px_12px] z-0"></div>
          <h1 className="text-2xl md:text-[28px] font-black text-[#1A1A1A] relative z-10 bg-white/60 pr-2 pb-2 rounded-br-lg">
            اطلاعات تماس
          </h1>
        </div>

        {/* کانتینر کارت‌ها (گرید واکنش‌گرا) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          
          {/* کارت اول: جهت مشاوره */}
          <div className="bg-white border border-gray-100 rounded-[20px] p-6 shadow-[0_4px_24px_rgba(0,0,0,0.02)] flex flex-col sm:flex-row sm:items-center justify-between gap-6 hover:shadow-[0_8px_32px_rgba(0,0,0,0.05)] transition-shadow duration-300">
            {/* بخش آیکون و عنوان */}
            <div className="flex items-center gap-3">
              <div className="text-[#1A1A1A]">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect>
                  <line x1="12" y1="18" x2="12.01" y2="18"></line>
                </svg>
              </div>
              <span className="text-[17px] font-bold text-[#1A1A1A]">جهت مشاوره</span>
            </div>
            
            {/* بخش شماره‌ها */}
            <div className="flex flex-col gap-2" dir="ltr">
              <span className="text-[16px] font-semibold text-[#374151] block text-left">
                ۰۹۱۲ ۳۴۵ ۶۷۸۹
              </span>
              <span className="text-[16px] font-semibold text-[#374151] block text-left">
                ۰۹۱۲ ۳۴۵ ۶۷۹۰
              </span>
            </div>
          </div>

          {/* کارت دوم: جهت شکایات و انتقادات */}
          <div className="bg-white border border-gray-100 rounded-[20px] p-6 shadow-[0_4px_24px_rgba(0,0,0,0.02)] flex flex-col sm:flex-row sm:items-center justify-between gap-6 hover:shadow-[0_8px_32px_rgba(0,0,0,0.05)] transition-shadow duration-300">
            {/* بخش آیکون و عنوان */}
            <div className="flex items-center gap-3">
              <div className="text-[#1A1A1A]">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                </svg>
              </div>
              <span className="text-[17px] font-bold text-[#1A1A1A]">جهت شکایات و انتقادات</span>
            </div>
            
            {/* بخش شماره‌ها */}
            <div className="flex flex-col gap-2" dir="ltr">
              <span className="text-[16px] font-semibold text-[#374151] block text-left">
                ۰۲۱-۷۷ ۴۲۵۸۶۷
              </span>
              <span className="text-[16px] font-semibold text-[#374151] block text-left">
                ۰۲۱-۷۷ ۴۲۵۸۶۸
              </span>
            </div>
          </div>

        </div>
      </section>
    </main>
  );
}
