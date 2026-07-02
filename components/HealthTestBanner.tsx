import Image from 'next/image';

export default function HealthTestBanner() {
  return (
    // بخش اصلی با عرض کامل و فاصله از بالا و پایین
    <section className="w-full max-w-7xl mx-auto px-4 py-12 md:py-16">
      
      {/* کانتینر بنر با پس‌زمینه سفید، گوشه‌های گرد شیک و سایه نرم */}
      <div className="flex flex-col md:flex-row items-center justify-between bg-white rounded-[32px] overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100">
        
        {/* بخش متن (راست) */}
        <div className="w-full md:w-1/2 p-8 md:p-12 lg:p-16 flex flex-col justify-center items-start">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-extrabold text-slate-800 leading-snug mb-4">
            همین حالا رایگان
            <br />
            تست سلامت بگیرید!
          </h2>
          <p className="text-slate-500 mb-8 text-sm md:text-base leading-relaxed max-w-sm">
            در کمتر از دو دقیقه سلامت خود را ارزیابی کنید و توصیه‌های پزشکی و تخصصی مناسب با شرایط خود را دریافت کنید.
          </p>
          
          <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3.5 px-8 rounded-xl transition-all duration-300 shadow-lg shadow-blue-600/30">
            شروع تست سلامت
          </button>
        </div>

        {/* بخش تصویر (چپ) */}
        <div className="w-full md:w-1/2 relative h-[250px] md:h-[380px] lg:h-[420px]">
          <Image 
            src="/images/health-test.jpg" // مطمئن شوید نام عکس دقیقاً همین است
            alt="تست سلامت رایگان" 
            fill 
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>

      </div>
    </section>
  );
}
