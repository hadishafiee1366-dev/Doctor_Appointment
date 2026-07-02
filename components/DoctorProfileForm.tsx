"use client";

import { useState, useEffect, FormEvent } from "react";
import { useRouter } from "next/navigation";

export default function DoctorProfileForm() {
  const router = useRouter();
  
  // State برای نگهداری مقادیر فرم
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    nationalCode: "",
    gender: "male",
    medicalSystemNumber: "",
    specialty: "",
    biography: "",
  });

  // State برای مدیریت لودینگ‌ها
  const [isFetching, setIsFetching] = useState(true); // برای زمان لود اولیه فرم
  const [isSaving, setIsSaving] = useState(false); // برای زمان زدن دکمه ذخیره
  const [message, setMessage] = useState({ type: "", text: "" });

  // 1. خواندن اطلاعات از دیتابیس به محض باز شدن صفحه (useEffect)
  useEffect(() => {
    const fetchProfileData = async () => {
      try {
        const response = await fetch("/api/doctors/profile", {
          method: "GET",
        });
        
        if (response.ok) {
          const data = await response.json();
          // پر کردن فرم با اطلاعات گرفته شده از دیتابیس
          setFormData({
            firstName: data.firstName || "",
            lastName: data.lastName || "",
            nationalCode: data.nationalCode || "",
            gender: data.gender || "male",
            medicalSystemNumber: data.medicalSystemNumber || "",
            specialty: data.specialty || "",
            biography: data.biography || "",
          });
        }
      } catch (error) {
        console.error("خطا در دریافت اطلاعات", error);
      } finally {
        setIsFetching(false); // پایان لودینگ اولیه
      }
    };

    fetchProfileData();
  }, []);

  // مدیریت تایپ کردن کاربر در فیلدها
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // 2. ذخیره اطلاعات پس از کلیک روی دکمه ثبت
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setMessage({ type: "", text: "" });

    try {
      const response = await fetch("/api/doctor/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) throw new Error(data.message || "خطا در ذخیره");

      setMessage({ type: "success", text: "اطلاعات با موفقیت ذخیره شد." });
      router.refresh(); 
      
    } catch (error: any) {
      setMessage({ type: "error", text: error.message });
    } finally {
      setIsSaving(false);
    }
  };

  // اگر در حال گرفتن اطلاعات اولیه است، یک لودینگ نشان بده
  if (isFetching) {
    return (
      <div className="flex justify-center items-center py-20">
        <p className="text-gray-500 font-medium">در حال دریافت اطلاعات شما...</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-2xl shadow-sm border border-gray-100">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-800">تکمیل پروفایل پزشک</h2>
      </div>

      {message.text && (
        <div className={`mb-6 p-4 rounded-lg text-sm ${message.type === "success" ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"}`}>
          {message.text}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">نام</label>
            <input type="text" name="firstName" value={formData.firstName} onChange={handleChange} required className="w-full px-4 py-2 border rounded-lg outline-none focus:border-blue-500" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">نام خانوادگی</label>
            <input type="text" name="lastName" value={formData.lastName} onChange={handleChange} required className="w-full px-4 py-2 border rounded-lg outline-none focus:border-blue-500" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">کد ملی</label>
            <input type="text" name="nationalCode" value={formData.nationalCode} onChange={handleChange} required maxLength={10} className="w-full px-4 py-2 border rounded-lg outline-none focus:border-blue-500 text-left" style={{ direction: "ltr" }} />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">شماره نظام پزشکی</label>
            <input type="text" name="medicalSystemNumber" value={formData.medicalSystemNumber} onChange={handleChange} required className="w-full px-4 py-2 border rounded-lg outline-none focus:border-blue-500 text-left" style={{ direction: "ltr" }} />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">تخصص</label>
            <input type="text" name="specialty" value={formData.specialty} onChange={handleChange} required className="w-full px-4 py-2 border rounded-lg outline-none focus:border-blue-500" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">جنسیت</label>
            <select name="gender" value={formData.gender} onChange={handleChange} className="w-full px-4 py-2 border rounded-lg outline-none focus:border-blue-500 bg-white">
              <option value="male">مرد</option>
              <option value="female">زن</option>
            </select>
          </div>

        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">بیوگرافی و سوابق (اختیاری)</label>
          <textarea name="biography" value={formData.biography} onChange={handleChange} rows={4} className="w-full px-4 py-2 border rounded-lg outline-none focus:border-blue-500 resize-none"></textarea>
        </div>

        <div className="flex justify-end mt-8">
          <button type="submit" disabled={isSaving} className={`px-8 py-3 rounded-lg text-white font-medium ${isSaving ? "bg-blue-400" : "bg-blue-600 hover:bg-blue-700"}`}>
            {isSaving ? "در حال ذخیره..." : "ثبت و ذخیره اطلاعات"}
          </button>
        </div>
      </form>
    </div>
  );
}
