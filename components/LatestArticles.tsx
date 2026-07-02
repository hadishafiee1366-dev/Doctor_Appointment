import Link from 'next/link';
import { ChevronLeft } from 'lucide-react';
import ArticleCard from './ArticleCard';

// دیتای تستی بر اساس تصویر ارسالی شما
const MOCK_ARTICLES = [
  {
    id: 1,
    title: '10 نشانه هشدار دهنده مشکلات قلبی',
    excerpt: 'اگر این 10 نشانه را داشتید حتما به پزشک مراجعه کنید ...',
    date: '۱۴۰۳/۰۸/۱۵',
    imageUrl: '/images/articles/heart-health.jpg', // مسیر تصویر خود را جایگزین کنید
  },
  {
    id: 2,
    title: '5 گام ساده برای پیشگیری از دیابت',
    excerpt: '5 گام ساده برای پیشگیری از دیابت نوع ۲ ...',
    date: '۱۴۰۳/۰۸/۱۰',
    imageUrl: '/images/articles/diabetes.jpg',
  },
  {
    id: 3,
    title: 'چگونه بهترین دکتر را برای نیازهای خود پیدا کنیم؟',
    excerpt: 'رزرو بهترین دکتر نیازمند یک‌سری پیشنیازها است که باید بدانید ...',
    date: '۱۴۰۳/۰۸/۰۵',
    imageUrl: '/images/articles/find-doctor.jpg',
  }
];

export default function LatestArticles() {
  return (
    <section className="w-full py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* هدر بخش مقالات */}
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-extrabold text-gray-800">
            آخرین مقالات
          </h2>
          <Link 
            href="/articles" 
            className="flex items-center gap-1 text-sm font-medium text-gray-500 hover:text-blue-500 transition-colors"
          >
            مشاهده همه
            <ChevronLeft className="w-4 h-4" />
          </Link>
        </div>

        {/* گرید مقالات */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {MOCK_ARTICLES.map((article) => (
            <ArticleCard
              key={article.id}
              id={article.id}
              title={article.title}
              excerpt={article.excerpt}
              date={article.date}
              imageUrl={article.imageUrl}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
