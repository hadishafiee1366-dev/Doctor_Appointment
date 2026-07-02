import React from 'react';

const specialties = [
  { id: 1, title: 'قلب و عروق', icon: '🫀', count: '۱۲۰ پزشک' },
  { id: 2, title: 'مغز و اعصاب', icon: '🧠', count: '۸۵ پزشک' },
  { id: 3, title: 'دندانپزشک', icon: '🦷', count: '۲۴۰ پزشک' },
  { id: 4, title: 'چشم پزشک', icon: '👁️', count: '۶۴ پزشک' },
  { id: 5, title: 'اطفال', icon: '👶', count: '۹۲ پزشک' },
  { id: 6, title: 'زنان و زایمان', icon: '🤰', count: '۱۵۰ پزشک' },
  { id: 7, title: 'گوارش', icon: '🦠', count: '۷۳ پزشک' },
  { id: 8, title: 'ارتوپدی', icon: '🦴', count: '۱۱۰ پزشک' },
];

export default function Categories() {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">تخصص‌های پزشکی</h2>
            <p className="text-gray-500">پزشک مورد نظر خود را بر اساس تخصص پیدا کنید</p>
          </div>
          <button className="text-blue-600 font-semibold hover:text-blue-700 hidden md:block">
            مشاهده همه تخصص‌ها &larr;
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {specialties.map((spec) => (
            <div 
              key={spec.id} 
              className="bg-gray-50 hover:bg-blue-50 border border-gray-100 hover:border-blue-200 rounded-2xl p-6 text-center cursor-pointer transition-all duration-300 group"
            >
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                {spec.icon}
              </div>
              <h3 className="font-semibold text-gray-800 text-lg mb-1">{spec.title}</h3>
              <p className="text-sm text-gray-500">{spec.count}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
