import Image from 'next/image';
import Link from 'next/link';

export interface ReviewProps {
  id: number;
  authorName: string;
  authorImage: string;
  date: string; // <-- اضافه شدن تاریخ
  text: string;
  rating: number;
  doctorName: string;
  doctorUrl: string;
}

export default function ReviewCard({
  authorName,
  authorImage,
  date,
  text,
  rating,
  doctorName,
  doctorUrl,
}: ReviewProps) {
  return (
    <div className="flex-none w-80 md:w-[400px] snap-center bg-white rounded-2xl p-5 border border-gray-100 shadow-sm flex flex-col justify-between">
      <div>
        {/* هدر کارت: عکس، نام، ستاره‌ها و تاریخ */}
        <div className="flex items-start justify-between mb-4">
          
          {/* بخش راست: عکس + (نام و ستاره‌ها) */}
          <div className="flex items-center gap-3">
            <div className="relative w-12 h-12 rounded-full overflow-hidden bg-gray-100 shrink-0">
              <Image
                src={authorImage}
                alt={authorName}
                fill
                className="object-cover"
              />
            </div>
            <div className="flex flex-col items-start gap-1">
              <span className="font-bold text-gray-800 text-sm">{authorName}</span>
              {/* ستاره‌ها داینامیک */}
              <div className="flex gap-0.5" dir="ltr" aria-label={`امتیاز ${rating} از 5`}>
                {[...Array(5)].map((_, index) => (
                  <svg
                    key={index}
                    className={`w-3.5 h-3.5 ${
                      index < rating ? 'text-yellow-400' : 'text-gray-200'
                    }`}
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
            </div>
          </div>
          
          {/* بخش چپ: تاریخ */}
          <span className="text-xs text-gray-400 pt-1">{date}</span>
        </div>

        {/* متن نظر */}
        <p className="text-gray-600 text-sm leading-7 text-justify mb-5 line-clamp-3">
          {text}
        </p>
      </div>

      {/* فوتر کارت: لینک به پزشک */}
      <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
        <span className="text-xs text-gray-500">درباره {doctorName}</span>
        <Link 
          href={doctorUrl}
          className="text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors"
        >
          مشاهده دکتر
        </Link>
      </div>
    </div>
  );
}
