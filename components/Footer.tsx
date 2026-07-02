"use client";

import Image from 'next/image';
import Link from 'next/link';
import { Smartphone, Phone, ArrowLeft } from 'lucide-react';
import { usePathname, useRouter } from 'next/navigation';

export default function Footer() {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogoClick = () => {
    if (pathname === '/') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      router.push('/');
    }
  };

  return (
    <footer className="bg-white border-t border-gray-200 mt-16 pt-12 pb-8" dir="rtl">
      <div className="container mx-auto px-4">
        
        {/* بخش اصلی فوتر (۴ ستون) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          
          {/* ستون اول: لینک‌های سریع */}
          <div>
            <h3 className="text-lg font-bold text-gray-800 mb-6">لینک‌های سریع</h3>
            <ul className="space-y-4 text-gray-400 text-sm font-medium">
              <li><Link href="/" className="hover:text-blue-600 transition-colors">صفحه اصلی</Link></li>
              <li><Link href="/doctor" className="hover:text-blue-600 transition-colors">لیست پزشکان</Link></li>
              <li><Link href="/faq" className="hover:text-blue-600 transition-colors">سوالات متداول</Link></li>
              <li><Link href="/about" className="hover:text-blue-600 transition-colors">درباره ما</Link></li>
              <li><Link href="/contact" className="hover:text-blue-600 transition-colors">تماس با ما</Link></li>
            </ul>
          </div>

          {/* ستون دوم: اطلاعات حقوقی */}
          <div>
            <h3 className="text-lg font-bold text-gray-800 mb-6">اطلاعات حقوقی</h3>
            <ul className="space-y-4 text-gray-400 text-sm font-medium">
              <li>تمامی حقوق محفوظ است.</li>
              <li>سال تأسیس یا بروزرسانی:</li>
              <li>2025</li>
            </ul>
          </div>

          {/* ستون سوم: اطلاعات تماس */}
          <div>
            <h3 className="text-lg font-bold text-gray-800 mb-6">اطلاعات تماس</h3>
            <div className="space-y-6 text-gray-400 text-sm font-medium">
              <div className="flex flex-col items-center sm:items-start gap-2">
                <Smartphone className="w-6 h-6 text-gray-500" strokeWidth={1.5} />
                <span>۰۹۱۲ ۳۴۵ ۶۷۸۹</span>
                <span>۰۹۱۲ ۳۴۵ ۶۷۹۰</span>
              </div>
              <div className="flex flex-col items-center sm:items-start gap-2">
                <Phone className="w-6 h-6 text-gray-500" strokeWidth={1.5} />
                <span>۰۲۱-۷۷ ۴۲۵۸۶۷</span>
                <span>۰۲۱-۷۷ ۴۲۵۸۶۸</span>
              </div>
            </div>
          </div>

          {/* ستون چهارم: مشترک شوید */}
          <div>
            <div className="bg-gray-50 p-6 rounded-2xl h-full flex flex-col">
              <h3 className="text-lg font-bold text-gray-800 mb-6 text-right">مشترک شوید</h3>
              <div className="flex items-center mb-6">
                <input 
                  type="email" 
                  placeholder="آدرس ایمیل" 
                  className="w-full px-4 py-3 border border-gray-200 rounded-r-lg text-right outline-none focus:border-blue-500 text-sm bg-white"
                />
                <button className="bg-blue-500 hover:bg-blue-600 text-white px-5 py-3 rounded-l-lg transition-colors flex items-center justify-center">
                  <ArrowLeft className="w-5 h-5" />
                </button>
              </div>
              <p className="text-gray-400 text-xs text-right leading-loose">
                اپلیکیشن رزرو نوبت برای گرفتن نوبت سریع و غیرحضوری و بهترین دکترهای متخصص با دکتر رزرو.
              </p>
            </div>
          </div>

        </div>

        {/* خط جداکننده و بخش پایینی */}
        <div className="border-t border-gray-200 pt-6 flex flex-col-reverse md:flex-row items-center justify-between gap-6">
          
          {/* سمت راست در سایت (آیتم اول) - شبکه‌های اجتماعی */}
          <div className="flex items-center gap-4">
            <Link href="#" className="hover:opacity-80 transition-opacity">
              <Image src="/images/layout/1-2.jpg" alt="اینستاگرام" width={28} height={28} />
            </Link>
            <Link href="#" className="hover:opacity-80 transition-opacity">
              <Image src="/images/layout/1-3.jpg" alt="تلگرام" width={28} height={28} />
            </Link>
            <Link href="#" className="hover:opacity-80 transition-opacity">
              <Image src="/images/layout/1-4.jpg" alt="واتس‌اپ" width={28} height={28} />
            </Link>
            <Link href="#" className="hover:opacity-80 transition-opacity">
              <Image src="/images/layout/1-5.jpg" alt="لینکداین" width={28} height={28} />
            </Link>
          </div>

          {/* سمت چپ در سایت (آیتم دوم) - لوگو و نام سایت */}
          <div 
            onClick={handleLogoClick}
            className="flex items-center gap-3 cursor-pointer select-none transition-opacity hover:opacity-80"
          >
             <span className="font-bold text-gray-800 text-xl">دکتر رزرو</span>
             <Image 
               src="/images/layout/1.jpg" 
               alt="لوگو دکتر رزرو" 
               width={40} 
               height={40} 
               className="object-contain"
             />
          </div>

        </div>

      </div>
    </footer>
  );
}
