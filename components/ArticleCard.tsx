import Image from 'next/image';
import Link from 'next/link';

interface ArticleCardProps {
  id: string | number;
  title: string;
  excerpt: string;
  date: string;
  imageUrl: string;
}

export default function ArticleCard({ id, title, excerpt, date, imageUrl }: ArticleCardProps) {
  return (
    <div className="flex flex-col bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300">
      {/* بخش تصویر */}
      <div className="relative w-full h-48 bg-gray-100">
        <Image
          src={imageUrl}
          alt={title}
          fill
          className="object-cover"
        />
      </div>

      {/* بخش محتوا */}
      <div className="flex flex-col flex-grow p-5">
        <h3 className="text-gray-900 font-bold text-lg mb-3 line-clamp-2 leading-8">
          {title}
        </h3>
        <p className="text-gray-500 text-sm mb-6 line-clamp-2 leading-7 flex-grow">
          {excerpt}
        </p>

        {/* فوتر کارت - اصلاح شده */}
        <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-50">
          {/* المان اول در RTL سمت راست قرار می‌گیرد */}
          <span className="text-gray-400 text-xs">
            {date}
          </span>
          
          {/* المان دوم در RTL سمت چپ قرار می‌گیرد */}
          <Link 
            href={`/articles/${id}`} 
            className="text-blue-500 text-sm font-medium hover:text-blue-700 transition-colors"
          >
            ادامه مطلب
          </Link>
        </div>
      </div>
    </div>
  );
}
