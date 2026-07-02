import Image from 'next/image';
import Link from 'next/link';
import { Clock, MessageSquare, ShieldCheck } from 'lucide-react';

export default function HeroSection() {
  return (
    <section className="w-full bg-white pt-12 pb-8" dir="rtl">
      <div className="container mx-auto px-4">
        
        {/* بخش بالایی: متن و تصویر */}
        <div className="flex flex-col md:flex-row items-center justify-between mb-16">
          
          {/* سمت راست: محتوای متنی */}
          <div className="w-full md:w-1/2 flex flex-col justify-center gap-6">
            <h1 className="text-4xl md:text-5xl font-black text-gray-900 leading-tight">
              سلامت شما، رسالت ما
            </h1>
            <p className="text-lg text-gray-500 max-w-md leading-relaxed">
              بهترین پزشکان در دسترس شما، نوبت‌دهی آنلاین مطمئن فقط با چند کلیک.
            </p>
            
            <div className="flex items-center gap-4 mt-4">
              <Link href="/doctor" className="bg-blue-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors inline-block text-center">
                رزرو نوبت
              </Link>
              <Link href="/contact" className="bg-white text-gray-600 border border-gray-300 px-8 py-3 rounded-lg font-medium hover:bg-gray-50 transition-colors inline-block text-center">
                پشتیبانی
              </Link>
            </div>
          </div>

          {/* سمت چپ: تصویر پزشکان */}
          <div className="w-full md:w-1/2 flex justify-end mt-8 md:mt-0">
            <div className="relative w-full max-w-[500px] aspect-[4/3]">
              <Image
                src="/images/hero/doctors.png"
                alt="تیم پزشکان دکتر رزرو"
                fill
                className="object-contain"
                priority
              />
            </div>
          </div>
          
        </div>

        {/* بخش پایینی: کارت‌های ویژگی */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* کارت ۱ */}
          <div className="border border-gray-100 rounded-2xl p-6 flex flex-col gap-3 shadow-sm bg-white">
            <div className="flex justify-end">
              <ShieldCheck className="w-6 h-6 text-gray-700" />
            </div>
            <h3 className="text-lg font-bold text-gray-800 text-right">مدیریت و تغییر نوبت ها به راحتی</h3>
            <p className="text-sm text-gray-500 text-right">توانایی لغو، تغییر و مدیریت نوبت ها به راحتی</p>
          </div>

          {/* کارت ۲ */}
          <div className="border border-gray-100 rounded-2xl p-6 flex flex-col gap-3 shadow-sm bg-white">
            <div className="flex justify-end">
              <MessageSquare className="w-6 h-6 text-gray-700" />
            </div>
            <h3 className="text-lg font-bold text-gray-800 text-right">اطمینان از انتخاب مجرب‌ترین پزشکان</h3>
            <p className="text-sm text-gray-500 text-right">بهترین پزشکان را با توجه به نظرات کاربران انتخاب کنید</p>
          </div>

          {/* کارت ۳ */}
          <div className="border border-gray-100 rounded-2xl p-6 flex flex-col gap-3 shadow-sm bg-white">
            <div className="flex justify-end">
              <Clock className="w-6 h-6 text-gray-700" />
            </div>
            <h3 className="text-lg font-bold text-gray-800 text-right">دسترسی ۲۴ ساعته به پزشکان</h3>
            <p className="text-sm text-gray-500 text-right">در هر زمانی میتوانید نوبت خود را رزرو کنید</p>
          </div>

        </div>

      </div>
    </section>
  );
}
