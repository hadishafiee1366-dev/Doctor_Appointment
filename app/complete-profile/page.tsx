"use client";

import { useEffect, useState } from "react";

export default function CompleteProfilePage() {
  const [isChecking, setIsChecking] = useState(true);
  const [role, setRole] = useState<string | null>(null);

  // === استیت‌های مربوط به فرم بیمار ===
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [nationalCode, setNationalCode] = useState("");
  const [gender, setGender] = useState("male");
  const [medicalSystemNumber, setMedicalSystemNumber] = useState("");
  const [specialty, setSpecialty] = useState("");
  const [biography, setBiography] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    console.log("===== COMPLETE PROFILE START =====");
    const storedRole = localStorage.getItem("userRole");
    console.log("Role:", storedRole);
    setRole(storedRole);
    setIsChecking(false);
  }, []);

  // === تابع ارسال اطلاعات بیمار ===
  const handlePatientSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!firstName.trim() || !lastName.trim()) {
      setErrorMsg("لطفاً نام و نام خانوادگی خود را به صورت کامل وارد کنید.");
      return;
    }

    setIsSubmitting(true);

    try {
      const res = await fetch("/api/user/profile", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ firstName, lastName }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "خطایی در ثبت اطلاعات رخ داد.");
      }

      // آپدیت کردن لوکال استوریج با اطلاعات جدید
      localStorage.setItem("isProfileComplete", "true");

if (data.user?.fullName) {
  localStorage.setItem("userName", data.user.fullName);
}

window.dispatchEvent(new Event("authStateChanged"));

if (role === "doctor") {
  window.location.href = "/doctor/dashboard";
} else {
  window.location.href = "/";
}
    } catch (error: any) {
      setErrorMsg(error.message);
    } finally {
      setIsSubmitting(false);
    }
  };
   const handleDoctorSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  setErrorMsg("");

  if (
    !firstName ||
    !lastName ||
    !nationalCode ||
    !medicalSystemNumber ||
    !specialty
  ) {
    setErrorMsg("تمام فیلدهای ضروری را تکمیل کنید.");
    return;
  }

  setIsSubmitting(true);

  try {
    const res = await fetch("/api/doctors/profile", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        firstName,
        lastName,
        nationalCode,
        gender,
        medicalSystemNumber,
        specialty,
        biography,
      }),
    });

    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.error);
    }

    localStorage.setItem("isProfileComplete", "true");

    window.dispatchEvent(new Event("authStateChanged"));

    window.location.href = "/doctor/dashboard";
  } catch (err: any) {
    setErrorMsg(err.message);
  } finally {
    setIsSubmitting(false);
  }
};
  // === تابع رد کردن و بازگشت (اختیاری بودن پروفایل) ===
  const handleSkip = () => {
    window.location.href = "/";
  };

  if (isChecking) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50">
        <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mb-4 shadow-sm"></div>
        <p className="text-slate-600 font-medium">
          در حال بررسی هویت و نشست کاربری...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        
        {/* ================= فرم بیمار ================= */}
        {role === "patient" && (
          <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-slate-200">
            <h1 className="text-2xl font-bold text-slate-800 mb-6 border-b pb-4">
              تکمیل اطلاعات بیمار
            </h1>

            {errorMsg && (
              <div className="mb-6 p-4 bg-red-50 text-red-600 border border-red-200 rounded-xl text-sm font-medium">
                {errorMsg}
              </div>
            )}

            <form onSubmit={handlePatientSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="firstName" className="block text-sm font-medium text-slate-700">
                    نام
                  </label>
                  <input
                    id="firstName"
                    type="text"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    disabled={isSubmitting}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all disabled:bg-slate-100 disabled:text-slate-400"
                    placeholder="مثال: علی"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="lastName" className="block text-sm font-medium text-slate-700">
                    نام خانوادگی
                  </label>
                  <input
                    id="lastName"
                    type="text"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    disabled={isSubmitting}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all disabled:bg-slate-100 disabled:text-slate-400"
                    placeholder="مثال: محمدی"
                  />
                </div>
              </div>

              <div className="pt-4 border-t flex flex-col-reverse sm:flex-row sm:justify-end sm:gap-4 gap-3">
                <button
                  type="button"
                  onClick={handleSkip}
                  disabled={isSubmitting}
                  className="px-6 py-3 rounded-xl text-slate-600 bg-slate-100 hover:bg-slate-200 font-medium transition-colors disabled:opacity-50 w-full sm:w-auto"
                >
                  بعداً تکمیل می‌کنم
                </button>
                
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-6 py-3 rounded-xl text-white bg-blue-600 hover:bg-blue-700 font-medium transition-colors flex items-center justify-center gap-2 shadow-sm disabled:opacity-70 disabled:cursor-not-allowed w-full sm:w-auto"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>در حال ثبت...</span>
                    </>
                  ) : (
                    <span>ذخیره اطلاعات</span>
                  )}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* ================= فرم پزشک ================= */}
        {role === "doctor" && (
  <div className="bg-white p-8 rounded-2xl shadow border">

    <h1 className="text-2xl font-bold mb-8">
      تکمیل اطلاعات پزشک
    </h1>

    {errorMsg && (
      <div className="mb-5 bg-red-50 text-red-600 p-3 rounded-lg">
        {errorMsg}
      </div>
    )}

    <form
      onSubmit={handleDoctorSubmit}
      className="space-y-5"
    >

      <input
        className="w-full border rounded-xl p-3"
        placeholder="نام"
        value={firstName}
        onChange={(e)=>setFirstName(e.target.value)}
      />

      <input
        className="w-full border rounded-xl p-3"
        placeholder="نام خانوادگی"
        value={lastName}
        onChange={(e)=>setLastName(e.target.value)}
      />

      <input
        className="w-full border rounded-xl p-3"
        placeholder="کد ملی"
        value={nationalCode}
        onChange={(e)=>setNationalCode(e.target.value)}
      />

      <select
        className="w-full border rounded-xl p-3"
        value={gender}
        onChange={(e)=>setGender(e.target.value)}
      >
        <option value="male">مرد</option>
        <option value="female">زن</option>
      </select>

      <input
        className="w-full border rounded-xl p-3"
        placeholder="شماره نظام پزشکی"
        value={medicalSystemNumber}
        onChange={(e)=>setMedicalSystemNumber(e.target.value)}
      />

      <input
        className="w-full border rounded-xl p-3"
        placeholder="تخصص"
        value={specialty}
        onChange={(e)=>setSpecialty(e.target.value)}
      />

      <textarea
        rows={5}
        className="w-full border rounded-xl p-3"
        placeholder="بیوگرافی"
        value={biography}
        onChange={(e)=>setBiography(e.target.value)}
      />

      <button
        disabled={isSubmitting}
        className="w-full bg-blue-600 text-white rounded-xl py-3"
      >
        {isSubmitting
          ? "در حال ذخیره..."
          : "ذخیره اطلاعات پزشک"}
      </button>

    </form>

  </div>
)}

        {/* ================= وضعیت نامعتبر ================= */}
        {role !== "doctor" && role !== "patient" && (
          <div className="bg-red-50 border border-red-200 text-red-600 p-4 rounded-xl text-center font-medium">
            نقش کاربری نامعتبر است. لطفاً دوباره وارد شوید.
          </div>
        )}

      </div>
    </div>
  );
}
