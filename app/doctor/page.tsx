"use client";

import { useState, useMemo, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import DoctorListCard from '@/components/DoctorListCard';
// کامپوننت داخلی که منطق اصلی و هوک‌ها در آن قرار دارند
function DoctorsListContent() {
  const searchParams = useSearchParams();
  const [doctors, setDoctors] = useState<any[]>([]);
  const [loadingDoctors, setLoadingDoctors] = useState(true);
  
  // ساخت آرایه‌ای از تخصص‌های بدون تکرار از روی دیتای پزشکان
  // (به بالا منتقل شد و با useMemo بهینه شد تا در useEffect قابل استفاده باشد)
  const allSpecialties = useMemo(() => {
  return Array.from(new Set(doctors.map(doc => doc.specialty)));
}, [doctors]);

  // --- تعریف State ها برای فیلترها ---
  // مقادیر اولیه خالی هستند، چون useEffect آن‌ها را به صورت هوشمند پر می‌کند
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSpecialty, setSelectedSpecialty] = useState("");
  const [hasEmptySlot, setHasEmptySlot] = useState(false);
  const [isOnlineConsultation, setIsOnlineConsultation] = useState(false);
  const [selectedCities, setSelectedCities] = useState<string[]>([]);
  const [selectedGender, setSelectedGender] = useState("");
  const [sortBy, setSortBy] = useState("پیش فرض");

  // تشخیص هوشمند و آپدیت کردن فیلدها در صورت تغییر URL
  useEffect(() => {
  const q = searchParams.get("search") || "";

  if (q) {
    const cleanQuery = q.trim().toLowerCase();

    const foundSpecialty =
      cleanQuery.length >= 2
        ? allSpecialties.find((sp) =>
            sp.toLowerCase().includes(cleanQuery)
          )
        : undefined;

    if (foundSpecialty) {
      setSelectedSpecialty(foundSpecialty);
      setSearchQuery("");
    } else {
      setSearchQuery(q);
      setSelectedSpecialty("");
    }
  } else {
    setSearchQuery("");
    setSelectedSpecialty("");
  }
}, [searchParams, allSpecialties]);

useEffect(() => {
  async function loadDoctors() {
    try {
      const res = await fetch("/api/doctors");

      if (!res.ok) {
        throw new Error("خطا در دریافت پزشکان");
      }

      const data = await res.json();

      setDoctors(data);
      console.log("Doctors:", doctors);
      console.log("Search Query:", searchQuery);
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingDoctors(false);
    }
  }

  loadDoctors();
}, []);

  // --- توابع مدیریت فیلترها ---
  const handleCityToggle = (city: string) => {
    setSelectedCities(prev => 
      prev.includes(city) ? prev.filter(c => c !== city) : [...prev, city]
    );
  };

  const clearAllFilters = () => {
    setSearchQuery("");
    setSelectedSpecialty("");
    setHasEmptySlot(false);
    setIsOnlineConsultation(false);
    setSelectedCities([]);
    setSelectedGender("");
    setSortBy("پیش فرض");
  };

  // --- اعمال منطق فیلتر روی داده‌ها ---
  const filteredDoctors = useMemo(() => {
  let result = [...doctors];

  // جستجو در نام و تخصص
  if (searchQuery) {
    const query = searchQuery.toLowerCase();

    result = result.filter((doctor) => {
      const fullName =
       doctor.name?.toLowerCase() || "";

      const specialty =
        doctor.specialty?.toLowerCase() || "";

      return (
        fullName.includes(query) ||
        specialty.includes(query)
      );
    });
  }

    // ۲. فیلتر تخصص
    if (selectedSpecialty && selectedSpecialty !== "تخصص مورد نظر را انتخاب کنید") {
      result = result.filter(doctor => 
        doctor.specialty.includes(selectedSpecialty)
      );
    }

    // ۳. فیلترهای وضعیت نوبت
    if (hasEmptySlot) {
      result = result.filter(doctor => doctor.isAvailable === true);
    }
    
    if (isOnlineConsultation) {
      result = result.filter(doctor => doctor.hasOnline === true);
    }

    // ۴. فیلتر شهر (پشتیبانی از انتخاب چند شهر همزمان)
    if (selectedCities.length > 0) {
      result = result.filter(doctor => {
        const doctorLocation = `${doctor.location || ''} ${doctor.fullAddress || ''}`;
        return selectedCities.some(city => doctorLocation.includes(city));
      });
    }

    // ۵. فیلتر جنسیت
    if (selectedGender) {
      result = result.filter(doctor => doctor.gender === selectedGender);
    }

    // ۶. مرتب‌سازی
    if (sortBy === "محبوب ترین") {
      result.sort(
  (a, b) =>
    (b.rating || 0) -
    (a.rating || 0)
);
    }

    return result;
  }, [searchQuery, selectedSpecialty, hasEmptySlot, isOnlineConsultation, selectedCities, selectedGender, sortBy]);

  return (
    <div className="bg-gray-50 min-h-screen py-8">
      <div className="container mx-auto px-4 max-w-7xl">
        
        {/* چیدمان اصلی: سایدبار در راست (1/4) و لیست در چپ (3/4) */}
        <div className="flex flex-col lg:flex-row gap-6">
          
          {/* سایدبار فیلترها (سمت راست) */}
          <aside className="w-full lg:w-1/4">
            <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm sticky top-4">
              <div className="flex justify-between items-center border-b pb-3 mb-4">
                <h2 className="font-bold flex items-center gap-2 text-gray-800">
                  <svg className="w-5 h-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" /></svg>
                  فیلترها
                </h2>
                <button onClick={clearAllFilters} className="text-xs text-red-500 hover:text-red-700">حذف همه فیلترها ✕</button>
              </div>

              {/* جستجو */}
              <div className="mb-5">
                <label className="block text-sm font-medium text-gray-700 mb-2">جستجوی پزشک</label>
                <input 
                  type="text" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="نام یا تخصص پزشک را وارد کنید..." 
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-blue-500" 
                />
              </div>

              {/* بخش تخصص ها */}
              <div className="mb-5">
                <label className="block text-sm font-medium text-gray-700 mb-2">تخصص ها</label>
                <select 
                  value={selectedSpecialty}
                  onChange={(e) => setSelectedSpecialty(e.target.value)}
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-blue-500 appearance-none bg-transparent"
                >
                  {/* گزینه پیش‌فرض برای نمایش همه */}
                  <option value="">همه تخصص‌ها</option>
                  
                  {/* رندر کردن داینامیک تخصص‌ها از روی دیتای پزشکان */}
                  {allSpecialties.map((specialty, index) => (
                    <option key={index} value={specialty}>
                      {specialty}
                    </option>
                  ))}
                </select>
              </div>

              {/* وضعیت نوبت دهی */}
              <div className="mb-5">
                <label className="block text-sm font-medium text-gray-700 mb-2">وضعیت نوبت دهی</label>
                <div className="space-y-2">
                  <label className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer">
                    <input 
                      type="checkbox" 
                      checked={hasEmptySlot}
                      onChange={(e) => setHasEmptySlot(e.target.checked)}
                      className="rounded text-blue-600 focus:ring-blue-500 w-4 h-4" 
                    />
                    پزشکان دارای نوبت خالی
                  </label>
                  <label className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer">
                    <input 
                      type="checkbox" 
                      checked={isOnlineConsultation}
                      onChange={(e) => setIsOnlineConsultation(e.target.checked)}
                      className="rounded text-blue-600 focus:ring-blue-500 w-4 h-4" 
                    />
                    مشاوره آنلاین
                  </label>
                </div>
              </div>

              {/* شهر */}
              <div className="mb-5">
                <label className="block text-sm font-medium text-gray-700 mb-2">استان / شهر</label>
                <div className="space-y-2 h-32 overflow-y-auto pr-2 custom-scrollbar">
                  {['تهران', 'کرج', 'مشهد', 'اصفهان', 'شیراز'].map((city, idx) => (
                    <label key={idx} className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer">
                      <input 
                        type="checkbox" 
                        checked={selectedCities.includes(city)}
                        onChange={() => handleCityToggle(city)}
                        className="rounded text-blue-600 focus:ring-blue-500 w-4 h-4" 
                      />
                      {city}
                    </label>
                  ))}
                </div>
              </div>

              {/* جنسیت */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">جنسیت پزشک</label>
                <div className="flex gap-4">
                  <label className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer">
                    <input 
                      type="radio" 
                      name="gender" 
                      value="خانم"
                      checked={selectedGender === "خانم"}
                      onChange={(e) => setSelectedGender(e.target.value)}
                      className="text-blue-600 focus:ring-blue-500 w-4 h-4" 
                    /> خانم
                  </label>
                  <label className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer">
                    <input 
                      type="radio" 
                      name="gender" 
                      value="آقا"
                      checked={selectedGender === "آقا"}
                      onChange={(e) => setSelectedGender(e.target.value)}
                      className="text-blue-600 focus:ring-blue-500 w-4 h-4" 
                    /> آقا
                  </label>
                </div>
              </div>

              <button 
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} 
                className="w-full bg-blue-600 text-white rounded-xl py-3 text-sm font-medium hover:bg-blue-700 transition shadow-sm"
              >
                اعمال فیلترها
              </button>
            </div>
          </aside>

          {/* لیست پزشکان (سمت چپ) */}
          <main className="w-full lg:w-3/4 flex flex-col gap-4">
            
            {/* هدر مرتب سازی */}
            <div className="bg-white border border-gray-100 rounded-2xl p-4 shadow-sm flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-4 text-sm">
                <span className="font-bold text-gray-800">مرتب سازی بر اساس:</span>
                <button 
                  onClick={() => setSortBy("پیش فرض")}
                  className={sortBy === "پیش فرض" ? "text-blue-600 font-medium" : "text-gray-500 hover:text-gray-800"}
                >
                  پیش فرض
                </button>
                <button 
                  onClick={() => setSortBy("محبوب ترین")}
                  className={sortBy === "محبوب ترین" ? "text-blue-600 font-medium" : "text-gray-500 hover:text-gray-800"}
                >
                  محبوب ترین
                </button>
                <button 
                  onClick={() => setSortBy("نزدیک ترین نوبت")}
                  className={sortBy === "نزدیک ترین نوبت" ? "text-blue-600 font-medium" : "text-gray-500 hover:text-gray-800"}
                >
                  نزدیک ترین نوبت
                </button>
              </div>
              <div className="text-sm text-gray-500">
                نمایش {filteredDoctors.length} پزشک
              </div>
            </div>

            {/* رندر کردن لیست پزشکان */}
            <div className="flex flex-col gap-4">
              {filteredDoctors.length > 0 ? (
                filteredDoctors.map((doctor) => (
                  <DoctorListCard key={doctor._id} doctor={doctor} />
                ))
              ) : (
                <div className="text-center py-10 bg-white border border-gray-100 rounded-2xl">
                  <p className="text-gray-500">پزشکی با این مشخصات یافت نشد.</p>
                </div>
              )}
            </div>

            {/* Pagination (صفحه بندی نمادین) */}
            <div className="flex justify-center mt-6">
              <div className="flex gap-1 bg-white border border-gray-100 rounded-xl p-1 shadow-sm">
                <button className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-500 hover:bg-gray-100">{'<'}</button>
                <button className="w-8 h-8 flex items-center justify-center rounded-lg bg-blue-50 text-blue-600 font-medium">۱</button>
                <button className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-500 hover:bg-gray-100">۲</button>
                <button className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-500 hover:bg-gray-100">۳</button>
                <button className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-500 hover:bg-gray-100">{'>'}</button>
              </div>
            </div>

          </main>
        </div>
      </div>
    </div>
  );
}

// کامپوننت اصلی که اکسپورت می‌شود و شامل Suspense است
export default function DoctorsListPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <p className="text-gray-500 font-medium">در حال بارگذاری پزشکان...</p>
      </div>
    }>
      <DoctorsListContent />
    </Suspense>
  );
}
