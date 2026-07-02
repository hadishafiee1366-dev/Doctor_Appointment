"use client";

import React, { useState } from 'react';
import { ChevronDownIcon, ChevronUpIcon, ChevronLeftIcon } from '@heroicons/react/24/outline'; // اطمینان حاصل کنید که heroicons نصب است

const faqs = [
  {
    question: "چگونه می‌توانم نوبت رزرو کنم؟",
    answer: "پس از پیدا کردن پزشک مورد نظر، بر روی دکمه «رزرو نوبت» کلیک کنید. سپس، تاریخ و ساعت مورد نظر خود را از تقویم پزشک انتخاب کنید و اطلاعات خود را وارد کنید. پس از تایید، نوبت شما ثبت خواهد شد و پیامک تایید برای شما ارسال می‌شود."
  },
  {
    question: "چگونه می‌توانم پزشک مورد نظرم را پیدا کنم؟",
    answer: "می‌توانید با استفاده از نوار جستجو در صفحه اصلی، نام پزشک، تخصص یا بیماری مورد نظر خود را جستجو کنید. همچنین می‌توانید از طریق دسته‌بندی تخصص‌ها پزشک مورد نظر را بیابید."
  },
  {
    question: "چگونه می‌توانم نوبت خود را لغو یا جابجا کنم؟",
    answer: "با ورود به حساب کاربری خود و مراجعه به بخش «نوبت‌های من»، می‌توانید نوبت‌های پیش رو را مشاهده کرده و در صورت نیاز آن‌ها را لغو و یا زمان آن‌ها را تغییر دهید."
  },
  {
    question: "آیا می‌توانم برای شخص دیگری نوبت رزرو کنم؟",
    answer: "بله، در هنگام ثبت اطلاعات نوبت، می‌توانید مشخصات بیمار (نام، نام خانوادگی، کد ملی و شماره تماس) را به جای اطلاعات خود وارد نمایید."
  },
  {
    question: "چگونه می‌توانم هزینه ویزیت را پرداخت کنم؟",
    answer: "هزینه ویزیت به دو صورت آنلاین (از طریق درگاه پرداخت اینترنتی) در زمان رزرو نوبت و یا به صورت حضوری در مطب پزشک قابل پرداخت می‌باشد (بسته به سیاست پزشک)."
  },
  {
    question: "چگونه می‌توانم نزدیک‌ترین پزشک به محل سکونت خود را پیدا کنم؟",
    answer: "در بخش جستجو، با انتخاب شهر و یا محله مورد نظر خود در فیلترهای جستجو، می‌توانید لیست پزشکان نزدیک به خود را مشاهده کنید."
  },
  {
    question: "آیا می‌توانم نسخه‌های الکترونیکی خود را از طریق وب‌سایت دریافت کنم؟",
    answer: "بله، در صورت ثبت نسخه الکترونیک توسط پزشک، می‌توانید با مراجعه به حساب کاربری خود در بخش «نسخه‌های من»، نسخه خود را مشاهده نمایید."
  }
];

const FaqItem = ({ faq, isOpen, toggleOpen }) => {
  return (
    <div className="border-b border-gray-200 py-5">
      <button
        onClick={toggleOpen}
        className="flex w-full items-center justify-between text-right focus:outline-none"
      >
        <span className="text-sm font-semibold text-gray-900 sm:text-base">
          {faq.question}
        </span>
        <span className="ml-6 flex h-7 items-center pr-2">
          {isOpen ? (
            <ChevronUpIcon className="h-5 w-5 text-gray-500" aria-hidden="true" />
          ) : (
            <ChevronDownIcon className="h-5 w-5 text-gray-500" aria-hidden="true" />
          )}
        </span>
      </button>
      {isOpen && (
        <div className="mt-4 pr-4">
          <p className="text-sm leading-7 text-gray-500 sm:text-base">
            {faq.answer}
          </p>
        </div>
      )}
    </div>
  );
};

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0); // به صورت پیش‌فرض سوال اول باز است

  const toggleOpen = (index) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16" dir="rtl">
      {/* هدر بخش */}
      <div className="flex items-center justify-between mb-8 pb-4 border-b border-gray-200">
        <h2 className="text-xl font-bold tracking-tight text-gray-900 sm:text-2xl">
          سوالات متداول
        </h2>
        <a
          href="#"
          className="flex items-center text-sm font-medium text-gray-500 hover:text-gray-900"
        >
          مشاهده همه
          <ChevronLeftIcon className="mr-1 h-4 w-4" aria-hidden="true" />
        </a>
      </div>

      {/* لیست آکاردئون */}
      <div className="mx-auto max-w-4xl divide-y divide-gray-200">
        {faqs.map((faq, index) => (
          <FaqItem
            key={index}
            faq={faq}
            isOpen={openIndex === index}
            toggleOpen={() => toggleOpen(index)}
          />
        ))}
      </div>
    </div>
  );
}
