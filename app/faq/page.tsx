"use client";

import { useState } from 'react';

// لیست سوالات استخراج شده از طرح فیگما
const faqs = [
  { question: "چگونه می‌توانم نوبت رزرو کنم؟", answer: "برای رزرو نوبت، ابتدا پزشک مورد نظر خود را جستجو کرده و پس از انتخاب زمان مناسب، روی دکمه ثبت نوبت کلیک کنید." },
  { question: "چگونه می‌توانم پزشک مورد نظرم را پیدا کنم؟", answer: "می‌توانید از نوار جستجوی بالای صفحه برای وارد کردن نام پزشک، تخصص یا شهر استفاده کنید." },
  { question: "آیا دکتر رزرو اپلیکیشن موبایل هم دارد؟", answer: "بله، اپلیکیشن دکتر رزرو برای هر دو سیستم عامل اندروید و iOS در دسترس است." },
  { question: "آیا دکتر رزرو فقط برای شهر خاصی است؟", answer: "خیر، خدمات ما در تمامی شهرهای بزرگ و کوچک کشور ارائه می‌شود." },
  { question: "چگونه می‌توانم نوبت خود را لغو یا جابجا کنم؟", answer: "از طریق پنل کاربری خود در بخش 'نوبت‌های من' می‌توانید نوبت خود را لغو یا به زمان دیگری موکول کنید." },
  { question: "آیا می‌توانم برای شخص دیگری نوبت رزرو کنم؟", answer: "بله، در هنگام ثبت نوبت می‌توانید مشخصات بیمار (مانند نام و کدملی) را وارد کنید." },
  { question: "چگونه می‌توانم از زمان‌بندی پزشکان مطلع شوم؟", answer: "با ورود به پروفایل هر پزشک، تقویم کاری و ساعت‌های آزاد ایشان قابل مشاهده است." },
  { question: "آیا می‌توانم نظرات سایر بیماران را درباره پزشکان بخوانم؟", answer: "بله، در انتهای پروفایل هر پزشک، بخش نظرات و امتیازات بیماران قبلی وجود دارد." },
  { question: "آیا اطلاعات شخصی و پزشکی من در وبسایت شما محفوظ می‌ماند؟", answer: "بله، حفظ حریم خصوصی کاربران اولویت ماست و تمامی اطلاعات به صورت رمزنگاری شده نگهداری می‌شوند." },
  { question: "چگونه می‌توانم هزینه ویزیت را پرداخت کنم؟", answer: "پرداخت از طریق درگاه‌های بانکی معتبر و به صورت آنلاین پس از تایید نوبت انجام می‌شود." },
  { question: "چگونه می‌توانم از عضویت پزشکان در وبسایت شما اطمینان حاصل کنم؟", answer: "تمامی پزشکان قبل از فعالیت در سایت، احراز هویت شده و مدارک نظام پزشکی آن‌ها بررسی می‌شود." },
  { question: "آیا می‌توانم بدون اینترنت نوبت رزرو کنم؟", answer: "خیر، در حال حاضر رزرو نوبت تنها از طریق بستر آنلاین (وبسایت و اپلیکیشن) امکان‌پذیر است." },
  { question: "چگونه می‌توانم نزدیک‌ترین پزشک به محل سکونت خود را پیدا کنم؟", answer: "با روشن کردن دسترسی موقعیت مکانی یا فیلتر کردن بر اساس منطقه و شهر می‌توانید نزدیک‌ترین پزشکان را بیابید." },
  { question: "آیا می‌توانم نسخه‌های الکترونیکی خود را از طریق وبسایت دریافت کنم؟", answer: "بله، در صورت تجویز نسخه الکترونیکی توسط پزشک، از طریق پنل کاربری قابل مشاهده و دریافت است." },
  { question: "در صورت بروز مشکل در رزرو نوبت، چگونه می‌توانم با پشتیبانی تماس بگیرم؟", answer: "تیم پشتیبانی ما به صورت ۲۴ ساعته از طریق تماس تلفنی و تیکت آماده پاسخگویی به شماست." },
];

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 md:px-8">
      <div className="max-w-4xl mx-auto">
        
        {/* عنوان صفحه */}
        <h1 className="text-2xl font-bold text-slate-800 mb-8 text-right">
          سوالات متداول
        </h1>

        {/* کانتینر اصلی سوالات */}
        <div className="relative bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden min-h-[600px] p-2 md:p-6">
          
          {/* علامت سوال پس‌زمینه (واترمارک) */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.03] select-none z-0">
            <span className="text-[400px] md:text-[600px] font-black text-slate-900 leading-none">
              ?
            </span>
          </div>

          {/* لیست آکاردئونی */}
          <div className="relative z-10 flex flex-col divide-y divide-slate-100">
            {faqs.map((faq, index) => (
              <div key={index} className="flex flex-col">
                <button
                  onClick={() => toggleFAQ(index)}
                  className="flex items-center justify-between w-full py-5 px-4 text-right transition-colors hover:bg-slate-50 focus:outline-none rounded-lg"
                >
                  <span className="text-sm md:text-base font-medium text-slate-700">
                    {faq.question}
                  </span>
                  
                  {/* آیکون فلش */}
                  <svg
                    className={`w-5 h-5 text-slate-400 transition-transform duration-300 flex-shrink-0 ${openIndex === index ? 'rotate-180' : ''}`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                
                {/* پاسخ (بدنه آکاردئون) */}
                <div
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${
                    openIndex === index ? 'max-h-96 opacity-100 mb-4' : 'max-h-0 opacity-0'
                  }`}
                >
                  <p className="px-4 py-2 text-sm text-slate-500 leading-relaxed border-r-2 border-blue-500 mr-4">
                    {faq.answer}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
