"use client"; // این خط برای استفاده از هوک‌ها ضروری است

import Image from 'next/image';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function SearchBanner() {
  const [searchValue, setSearchValue] = useState("");
  const router = useRouter();

  // تابع هندل کردن جستجو
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault(); // جلوگیری از رفرش شدن صفحه
    
    if (searchValue.trim()) {
      // اگر متنی وارد شده بود، آن را به URL اضافه می‌کنیم
      router.push(`/doctor?search=${encodeURIComponent(searchValue.trim())}`);
    } else {
      // اگر فیلد خالی بود، فقط به صفحه لیست پزشکان می‌رویم
      router.push('/doctor'); 
    }
  };

  return (
    <section className="container mx-auto px-4 my-12">
      {/* Container بنر */}
      <div className="relative w-full h-[250px] md:h-[350px] rounded-[32px] overflow-hidden flex items-center justify-center">
        
        {/* تصویر پس‌زمینه */}
        <Image 
          src="/images/search-bg.jpg"
          alt="جستجوی بهترین پزشکان"
          fill
          className="object-cover object-center"
          priority
        />
        
        {/* لایه تیره (Overlay) */}
        <div className="absolute inset-0 bg-black/30"></div>

        {/* محتوای روی بنر */}
        <div className="relative z-10 flex flex-col items-center w-full px-4 text-center">
          <h2 className="text-white text-xl md:text-4xl font-bold mb-3 md:mb-4 drop-shadow-md">
            فقط یک جستجو با بهترین پزشکان فاصله دارید
          </h2>
          <p className="text-white text-sm md:text-lg mb-6 md:mb-8 drop-shadow-md">
            در کمتر از ۱ دقیقه نوبت خود را رزرو کنید
          </p>

          {/* تبدیل به Form برای پشتیبانی از دکمه Enter */}
          <form 
            onSubmit={handleSearch}
            className="flex items-center w-full max-w-2xl bg-white rounded-full p-1.5 pl-4 shadow-lg"
          >
            <input 
              type="text"
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              placeholder="پزشک یا تخصص مورد نظر خود را جستجو کنید..."
              className="flex-1 bg-transparent border-none outline-none text-gray-700 px-4 text-xs md:text-sm placeholder:text-gray-400"
            />
            {/* آیکون ذره‌بین - type به submit تغییر کرد */}
            <button 
              type="submit"
              className="text-gray-400 hover:text-gray-700 transition-colors p-2 shrink-0"
              aria-label="جستجو"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 md:w-6 md:h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
              </svg>
            </button>
          </form>
        </div>

      </div>
    </section>
  );
}
