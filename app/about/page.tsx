import About from '@/components/About';
import WhyUs from '@/components/WhyUs';
import Technology from '@/components/Technology'; 
import Achievements from '@/components/Achievements'; 
import OurTeam from '@/components/OurTeam';

export const metadata = {
  title: 'درباره ما | رزرو نوبت پزشک',
  description: 'اطلاعات بیشتر درباره پلتفرم رزرو نوبت پزشک',
};

export default function AboutPage() {
  return (
    <main className="flex flex-col w-full min-h-screen">
      <About />
      <WhyUs /> {/* اضافه شدن بخش چرا دکتر رزرو */}
      <Technology /> {/* اضافه شدن بخش تکنولوژی */}
      <Achievements /> {/* اضافه کردن کامپوننت افتخارات */}
      <OurTeam /> {/* نمایش در انتهای صفحه */}
    </main>
  );
}
