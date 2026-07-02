import Image from 'next/image';

export default function About() {
  return (
    <section className="w-full max-w-[1440px] mx-auto px-4 md:px-8 lg:px-16 py-12 lg:py-20">
      <div className="flex flex-col lg:flex-row items-center justify-between gap-16 lg:gap-24">
        
        {/* بخش متن (سمت راست) */}
        <div className="w-full lg:w-1/2 text-right flex flex-col gap-6">
          <h2 className="text-3xl md:text-4xl font-black text-[#1A1A1A]">
            درباره دکتر رزرو
          </h2>
          
          <h3 className="text-xl md:text-[22px] font-bold text-[#1A1A1A] leading-relaxed mt-2">
            نوبت‌دهی سریع و هوشمند برای پزشکان و بیماران
          </h3>
          
          <p className="text-[#666666] leading-8 text-base md:text-lg text-justify md:text-right">
            دکتر رزرو یک پلتفرم مدرن و کاربرپسند برای مدیریت نوبت‌دهی پزشکان و بیماران است. ما با ارائه یک سیستم هوشمند، به پزشکان کمک می‌کنیم تا زمان‌های خود را بهتر مدیریت کنند و به بیماران این امکان را می‌دهیم که بدون اتلاف وقت، نوبت خود را به‌صورت آنلاین رزرو کنند.
          </p>
        </div>

        {/* بخش تصاویر (سمت چپ) */}
        <div className="w-full lg:w-1/2 flex items-center justify-center lg:justify-end relative h-[450px]">
          
          {/* کانتینر مک‌بوک */}
          <div className="relative z-10 mr-auto lg:mr-24 w-[696px] max-w-full">
            <div className="relative w-full aspect-[696/426]">
              <Image
                src="/images/macbook.png"
                alt="نمایش پلتفرم دکتر رزرو در لپ‌تاپ"
                fill
                className="object-contain"
                sizes="(max-width: 768px) 100vw, 696px"
                priority
              />
            </div>
          </div>

          {/* کانتینر آیفون (سمت راست مک‌بوک و روی آن) */}
          <div className="absolute z-20 top-1/2 -translate-y-1/2 right-[5%] lg:-right-4 w-[149px] h-[286px] drop-shadow-xl">
            <div className="relative w-full h-full">
              <Image
                src="/images/iphone.png"
                alt="نمایش پلتفرم دکتر رزرو در موبایل"
                fill
                className="object-contain"
                sizes="149px"
              />
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
