// components/Technology.tsx
import Image from 'next/image';

export default function Technology() {
  return (
    <section className="w-full max-w-[1440px] mx-auto px-4 md:px-8 lg:px-16 py-12 md:py-20" dir="rtl">
      <div className="flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-16">
        
        {/* بخش تصاویر */}
        <div className="w-full lg:w-1/2 flex items-center justify-center lg:justify-start gap-4 sm:gap-6">
          
          {/* تصویر بزرگتر (عنصر اول در RTL در سمت راست قرار می‌گیرد) */}
          <div className="w-[55%] max-w-[284px] flex-shrink-0 relative">
            {/* نام فایل را با نام عکس گوشی بزرگ جایگزین کنید */}
            <Image 
              src="/images/iphone-large.png" 
              alt="نمای اصلی اپلیکیشن دکتر رزرو" 
              width={284}
              height={541}
              className="w-full h-auto drop-shadow-2xl object-contain"
            />
          </div>

          {/* تصویر کوچکتر (عنصر دوم در RTL در سمت چپ قرار می‌گیرد) */}
          <div className="w-[40%] max-w-[190px] flex-shrink-0 relative">
            {/* نام فایل را با نام عکس گوشی کوچک جایگزین کنید */}
            <Image 
              src="/images/iphone-small.png" 
              alt="نمای دوم اپلیکیشن دکتر رزرو" 
              width={190}
              height={417}
              className="w-full h-auto drop-shadow-xl object-contain"
            />
          </div>

        </div>

        {/* بخش متن (در حالت RTL در سمت چپ قرار می‌گیرد) */}
        <div className="w-full lg:w-1/2 flex flex-col gap-6 text-right">
          <h2 className="text-2xl md:text-[28px] lg:text-[32px] font-black text-[#1A1A1A]">
            تکنولوژی در خدمت سلامت
          </h2>
          
          <div className="flex flex-col gap-5 text-[14px] md:text-[15px] lg:text-[16px] text-[#4B5563] leading-[2] md:leading-[2.2] text-justify">
            <p>
              ما با استفاده از فناوری‌های روز، فرایند نوبت‌دهی پزشکی را به سطحی جدید ارتقا داده‌ایم. دکتر رزرو با بهره‌گیری از الگوریتم‌های هوشمند، سیستم یادآوری خودکار و داده‌های ایمن‌شده، بستری مطمئن و سریع برای دریافت خدمات پزشکی فراهم کرده است.
            </p>
            <p>
              طراحی کاربرپسند و دسترسی آسان به اطلاعات، باعث شده تا بیماران بدون پیچیدگی‌های اضافی و در کمترین زمان، نوبت موردنظر خود را رزرو کنند. همچنین، پزشکان می‌توانند با مدیریت دقیق‌تر زمان‌های خود، بهره‌وری بیشتری داشته باشند.
            </p>
            <p>
              با دکتر رزرو، نوبت‌دهی دیگر یک چالش نیست، بلکه تجربه‌ای راحت، سریع و بدون دغدغه است.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
