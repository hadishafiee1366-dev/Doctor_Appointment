import Link from 'next/link';
import ReviewCard, { ReviewProps } from './ReviewCard';

// دیتای تستی بر اساس طرح شما (قابل تغییر)
const reviewsData: ReviewProps[] = [
  {
    id: 1,
    authorName: 'رها مرادی',
    authorImage: '/images/users/user-1.jpg', // آدرس عکس در پوشه public قرار گیرد
    date: '(۱۴۰۳/۱۰/۲۰)', // تاریخ اضافه شد
    text: 'سلام دکتر بسیار خون گرم و مهربون بود.',
    rating: 4,
    doctorName: 'دکتر زهرا وارسته',
    doctorUrl: '/doctors/Miss.Varasteh',
  },
  {
    id: 2,
    authorName: 'میترا',
    authorImage: '/images/users/user-2.jpg',
    date: '(۱۴۰۳/۱۰/۲۰)',
    text: 'دکتر عالی هستند و تشخیصشون درست در اولین معاینه بیماری را تشخیص دادند و با تحویز یک نسخه درمان کردند.',
    rating: 4,
    doctorName: 'دکتر محمود محودی ',
    doctorUrl: '/doctors/Mahmoudi',
  },
  {
    id: 3,
    authorName: 'حسن احمدی',
    authorImage: '/images/users/user-3.jpg',
    date: '(۱۴۰۳/۱۰/۲۰)',
    text: 'دکتر عالی هستند و نشخیصشون درست بود و وزد خوب شدم.',
    rating: 4,
    doctorName: 'دکتر علی وارسته',
    doctorUrl: '/doctors/Mr.Varasteh',
  },
];

export default function UserReviews() {
  return (
    <section className="py-12 bg-gray-50">
      <div className="container mx-auto px-4">
        
        {/* هدر بخش: عنوان و دکمه مشاهده همه */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">نظرات بیماران</h2>
            <p className="text-sm text-gray-500">تجربه مراجعه‌کنندگان به پزشکان ما</p>
          </div>
          
          <Link 
            href="/reviews" 
            className="hidden md:flex items-center gap-2 text-blue-600 hover:text-blue-700 font-semibold text-sm transition-colors"
          >
            مشاهده همه نظرات
            <svg className="w-4 h-4 rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>

        {/* لیست کارت‌ها (اسلایدر افقی) */}
        <div className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory hide-scrollbar">
          {reviewsData.map((review) => (
            <ReviewCard key={review.id} {...review} />
          ))}
        </div>
        
        {/* دکمه مشاهده همه برای موبایل */}
        <div className="mt-6 text-center md:hidden">
          <Link 
            href="/reviews" 
            className="inline-flex items-center justify-center w-full py-3 border border-blue-600 text-blue-600 rounded-xl font-semibold text-sm hover:bg-blue-50 transition-colors"
          >
            مشاهده همه نظرات
          </Link>
        </div>
      </div>
    </section>
  );
}
