import Image from 'next/image';
import Link from 'next/link';

// تعریف داده‌ها به صورت آرایه برای تمیزی کد و رندر داینامیک
const specialties = [
  { id: 1, title: 'قلب و عروق', count: '+۱۴۵ پزشک', icon: '/images/specialties/heart.png' },
  { id: 2, title: 'ارتوپد', count: '+۱۴۵ پزشک', icon: '/images/specialties/orthopedic.png' },
  { id: 3, title: 'مغزواعصاب', count: '+۱۴۵ پزشک', icon: '/images/specialties/neurology.png' },
  { id: 4, title: 'دستگاه تنفسی', count: '+۱۴۵ پزشک', icon: '/images/specialties/respiratory.png' },
  { id: 5, title: 'چشم پزشکی', count: '+۱۴۵ پزشک', icon: '/images/specialties/ophthalmology.png' },
  { id: 6, title: 'اطفال', count: '+۱۴۵ پزشک', icon: '/images/specialties/pediatrics.png' },
  { id: 7, title: 'گوش حلق،بینی', count: '+۱۴۵ پزشک', icon: '/images/specialties/ent.png' },
];

export default function SpecialtiesList() {
  return (
    <section className="container mx-auto px-4 py-12">
      {/* هدر بخش */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl md:text-2xl font-bold text-gray-800">لیست تخصص ها</h2>
        <Link 
          href="/specialties" 
          className="flex items-center gap-1 text-gray-500 hover:text-blue-600 transition-colors text-sm md:text-base"
        >
          مشاهده همه
          {/* آیکون فلش (Chevron Left) */}
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </Link>
      </div>

      {/* کانتینر کارت‌ها */}
      {/* در موبایل حالت اسکرول افقی دارد و در دسکتاپ به صورت گرید ۷ ستونه نمایش داده می‌شود */}
      <div className="flex overflow-x-auto pb-4 gap-4 lg:grid lg:grid-cols-7 md:grid-cols-4 sm:grid-cols-3 lg:overflow-visible no-scrollbar">
        {specialties.map((specialty) => (
          <div 
            key={specialty.id} 
            className="flex-shrink-0 w-36 lg:w-auto flex flex-col items-center justify-center p-5 border border-gray-100 rounded-2xl bg-white hover:shadow-md hover:-translate-y-1 transition-all duration-300 cursor-pointer"
          >
            {/* بخش آیکون */}
            <div className="w-14 h-14 relative mb-4">
              <Image 
                src={specialty.icon} 
                alt={specialty.title}
                fill
                className="object-contain"
              />
            </div>
            
            {/* متون */}
            <h3 className="text-gray-800 font-semibold mb-1 text-sm md:text-base whitespace-nowrap">
              {specialty.title}
            </h3>
            <p className="text-gray-400 text-xs">
              {specialty.count}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
