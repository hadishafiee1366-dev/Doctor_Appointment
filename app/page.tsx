import FaqSection from '@/components/FaqSection'; 
// یا اگر از @ پشتیبانی نمی‌کند: import FaqSection from '../components/FaqSection';
import HeroSection from '@/components/HeroSection';
import SearchBanner from '@/components/SearchBanner';
import SpecialtiesList from "@/components/SpecialtiesList";
import PopularDoctors from "@/components/PopularDoctors"; // 
import HealthTestBanner from '@/components/HealthTestBanner'
import LatestDoctors from '@/components/LatestDoctors';
import UserReviews from '@/components/UserReviews'; //
import LatestArticles from "@/components/LatestArticles";
import Footer from '@/components/Footer';
import Header from '@/components/Header';

export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col">
      <HeroSection />
      {/* فرض می‌کنیم کامپوننت ویژگی‌ها اینجا قرار دارد */}
      <SearchBanner />
      <SpecialtiesList />
      {/* اضافه کردن بخش محبوب‌ترین پزشکان */}
      <PopularDoctors />
      <HealthTestBanner />
      
      <LatestDoctors />
      
      {/* اضافه شدن بخش نظرات کاربران */}
      <UserReviews />

      {/* اضافه کردن بخش سوالات متداول */}
      <FaqSection />

      {/* اضافه کردن بخش جدید مقالات */}
      <LatestArticles />
      
    </main>
  );
}
