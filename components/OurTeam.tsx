// components/OurTeam.tsx
import React from 'react';
import Image from 'next/image';

// تعریف تایپ برای اعضای تیم
type TeamMember = {
  id: number;
  name: string;
  role: string;
  image: string;
};

// آرایه اطلاعات تیم
const teamMembers: TeamMember[] = [
  { id: 1, name: 'Mehdi Zarei', role: 'UI/UX Designer', image: '/images/Mehdi Zarei.JPG' },
  { id: 2, name: 'Mohamad Reza Abiri', role: 'UI/UX Designer', image: '/images/Mohamad Reza Abiri.JPG' },
  { id: 3, name: 'Zahra Moradian', role: 'UI/UX Designer', image: '/images/Zahra Moradian.JPG' },
  { id: 4, name: 'Reza Sherafat', role: 'UI/UX Designer', image: '/images/Reza Sherafat.JPG' },
  { id: 5, name: 'Majid Borhani', role: 'UI/UX Designer', image: '/images/Majid Borhani.JPG' },
];

// ساب‌کامپوننت برای نمایش هر کارت (جهت تمیزی کد و استفاده مجدد)
const TeamCard = ({ member, className = '' }: { member: TeamMember, className?: string }) => (
  <div 
    className={`bg-white rounded-[24px] p-3 pb-4 shadow-[0_8px_30px_rgba(0,0,0,0.04)] border border-gray-100 flex flex-col w-[260px] transition-transform hover:-translate-y-2 duration-300 ${className}`}
  >
    <div className="relative w-full h-[250px] rounded-[18px] overflow-hidden mb-4 bg-gray-50">
      <Image
        src={member.image}
        alt={member.name}
        fill
        className="object-cover"
        sizes="(max-width: 768px) 100vw, 260px"
      />
    </div>
    <div className="px-3 text-left" dir="ltr">
      <h3 className="text-[17px] font-black text-[#1A1A1A] mb-1 tracking-tight">
        {member.name}
      </h3>
      <p className="text-[13px] text-[#6B7280] font-medium">
        {member.role}
      </p>
    </div>
  </div>
);

export default function OurTeam() {
  return (
    <section className="w-full max-w-[1440px] mx-auto px-4 md:px-8 lg:px-16 py-16 md:py-24" dir="rtl">
      
      {/* عنوان بخش */}
      <div className="text-center mb-16 md:mb-20">
        <h2 className="text-2xl md:text-[32px] font-black text-[#1A1A1A]">
          تیم ما
        </h2>
      </div>

      {/* چیدمان دسکتاپ (دقیقا مطابق طرح فیگما با حالت پله‌ای) */}
      <div className="hidden lg:flex flex-col items-center relative">
        {/* ردیف اول (۳ نفر) */}
        <div className="flex justify-center gap-8">
          <TeamCard member={teamMembers[0]} className="mt-16" />
          <TeamCard member={teamMembers[1]} className="mt-0" />
          <TeamCard member={teamMembers[2]} className="mt-16" />
        </div>
        
        {/* ردیف دوم (۲ نفر) */}
        {/* تغییر از mt-10- به mt-2- برای پایین‌تر آمدن کارت‌ها و جلوگیری از پوشاندن متن */}
        <div className="flex justify-center gap-8 -mt-2 relative z-10">
          <TeamCard member={teamMembers[3]} />
          <TeamCard member={teamMembers[4]} />
        </div>
      </div>


      {/* چیدمان موبایل و تبلت (گرید منعطف برای جلوگیری از به هم ریختگی) */}
      <div className="flex lg:hidden flex-wrap justify-center gap-6">
        {teamMembers.map((member) => (
          <TeamCard key={member.id} member={member} />
        ))}
      </div>

    </section>
  );
}
