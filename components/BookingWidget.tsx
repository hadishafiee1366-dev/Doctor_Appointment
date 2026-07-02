'use client';

import { useAuth } from "@/context/AuthContext";
import { useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import AuthModal from '@/components/AuthModal'; // اضافه شدن ایمپورت مودال

export interface ScheduleSlot {
  time: string;
  isAvailable: boolean;
}
export interface DailySchedule {
  date: string;
  slots: ScheduleSlot[];
}

interface BookingWidgetProps {
  schedule?: DailySchedule[];
  firstAvailableDate?: string | null;
  price?: number;
}

export default function BookingWidget({ 
  schedule = [], 
  firstAvailableDate,
  price,
}: BookingWidgetProps) {
  
  const { user } = useAuth();
  const router = useRouter();
  const currentMonthName = "تیر ماه 1405";
  const daysInMonth = Array.from({ length: 30 }, (_, i) => (i + 1).toString());
  
  const initialDate = firstAvailableDate || (schedule.length > 0 ? schedule[0].date : '15');
  
  const [selectedDate, setSelectedDate] = useState<string | null>(initialDate);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  
  // استیت مربوط به باز و بسته شدن مودال
  const [showLoginModal, setShowLoginModal] = useState(false);

  useEffect(() => {
    setSelectedTime(null);
  }, [selectedDate]);

  const currentDaySchedule = schedule.find(day => day.date === selectedDate || day.date.includes(selectedDate as string));
  
  const slots = currentDaySchedule?.slots || [
    { time: '۹:۱۵', isAvailable: false },
    { time: '۹:۳۰', isAvailable: false },
    { time: '۹:۴۵', isAvailable: false },
    { time: '۱۰:۰۰', isAvailable: false },
    { time: '۱۰:۱۵', isAvailable: true },
    { time: '۱۰:۳۰', isAvailable: true },
    { time: '۱۰:۴۵', isAvailable: true },
    { time: '۱۱:۰۰', isAvailable: true },
    { time: '۱۱:۱۵', isAvailable: true },
  ];

  const handleBooking = () => {
  if (!selectedDate || !selectedTime) return;

  // ذخیره اطلاعات نوبت برای ادامه فرآیند بعد از ورود
  sessionStorage.setItem(
    "pendingAppointment",
    JSON.stringify({
      date: selectedDate,
      time: selectedTime,
      price,
    })
  );

  // اگر لاگین نیست
  if (!user) {
    localStorage.setItem("loginPurpose", "booking");
    localStorage.setItem("defaultRole", "patient");

    setShowLoginModal(true);
    return;
  }

  // اگر لاگین است مستقیم ادامه پرداخت
  router.push("/payment");
};

  const weekdays = ['شنبه', 'یکشنبه', 'دوشنبه', 'سه‌شنبه', 'چهارشنبه', 'پنج‌شنبه', 'جمعه'];

  return (
    <>
      <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07)] w-full max-w-md mx-auto flex flex-col font-sans">
        
        {/* هدر تقویم */}
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-bold text-gray-800">تقویم</h3>
          <span className="text-sm font-medium text-gray-500">
            {selectedDate ? `${selectedDate} ${currentMonthName}` : currentMonthName}
          </span>
        </div>

        {/* بخش انتخاب ماه */}
        <div className="flex items-center justify-between mb-4">
          <button className="w-8 h-8 flex items-center justify-center rounded-full bg-blue-50 text-blue-600 hover:bg-blue-100 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
              <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
            </svg>
          </button>
          <span className="font-bold text-gray-800">{currentMonthName}</span>
          <button className="w-8 h-8 flex items-center justify-center rounded-full bg-blue-50 text-blue-600 hover:bg-blue-100 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
            </svg>
          </button>
        </div>

        {/* گرید تقویم */}
        <div className="bg-gray-50/70 rounded-2xl p-4 mb-6">
          <div className="grid grid-cols-7 gap-1 mb-4">
            {weekdays.map(day => (
              <div key={day} className="text-center text-[10px] sm:text-xs font-medium text-gray-500">
                {day}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-y-3 gap-x-1">
            <div className="text-center"></div>
            <div className="text-center"></div>
            
            {daysInMonth.map((day) => {
              const isSelected = selectedDate === day;
              return (
                <button
                  key={day}
                  onClick={() => setSelectedDate(day)}
                  className={`w-8 h-8 sm:w-9 sm:h-9 mx-auto flex items-center justify-center rounded-full text-sm font-medium transition-all duration-200
                    ${isSelected 
                      ? 'bg-blue-600 text-white shadow-md shadow-blue-200' 
                      : 'text-gray-600 hover:bg-gray-200'
                    }
                  `}
                >
                  {day}
                </button>
              );
            })}
          </div>
        </div>

        {/* بخش اسلات‌های زمانی */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          {slots.map((slot, index) => {
            const isSelected = selectedTime === slot.time;
            return (
              <button
                key={index}
                disabled={!slot.isAvailable}
                onClick={() => setSelectedTime(slot.time)}
                className={`py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 
                  ${!slot.isAvailable 
                    ? 'bg-gray-200/80 text-gray-400 cursor-not-allowed'
                    : isSelected
                      ? 'bg-blue-500 text-white shadow-md shadow-blue-200'
                      : 'bg-white text-blue-500 border border-blue-400 hover:bg-blue-50'
                  }
                `}
              >
                {slot.time}
              </button>
            );
          })}
        </div>

        {/* نمایش هزینه ویزیت */}
        {price !== undefined && (
          <div className="flex justify-between items-center mb-4 px-1">
            <span className="text-sm font-semibold text-gray-700">هزینه ویزیت:</span>
            <span className="text-sm font-bold text-gray-900">
              {price.toLocaleString('fa-IR')} <span className="text-xs font-normal text-gray-500">تومان</span>
            </span>
          </div>
        )}

        {/* دکمه رزرو نوبت */}
        <button
          onClick={handleBooking}
          disabled={!selectedDate || !selectedTime}
          className="w-full py-3.5 rounded-xl bg-blue-500 text-white font-bold text-sm shadow-md shadow-blue-200 transition-all duration-200 hover:bg-blue-600 disabled:opacity-60 disabled:cursor-not-allowed disabled:shadow-none"
        >
          رزرو نوبت
        </button>
      </div>

      {/* کامپوننت مودال احراز هویت */}
      <AuthModal
  isOpen={showLoginModal}
  onClose={() => setShowLoginModal(false)}
/>
    </>
  );
}
