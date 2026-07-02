"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";

// تابع استانداردسازی اعداد فارسی و عربی به انگلیسی
const normalizeNumbers = (value: string) => {
  return value
    .replace(/[۰-۹]/g, (w) => String.fromCharCode(w.charCodeAt(0) - 1728))
    .replace(/[٠-٩]/g, (w) => String.fromCharCode(w.charCodeAt(0) - 1584));
};

export default function LoginPage() {
  const router = useRouter();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [mobile, setMobile] = useState("");
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleMobileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // استانداردسازی ورودی کاربر در لحظه
    const value = normalizeNumbers(e.target.value);

    if (error) setError("");
    if (!/^\d*$/.test(value)) return;
    if (value.length > 11) return;
    if (value.length > 0 && value[0] !== "0") {
      setError("شماره موبایل باید با ۰ شروع شود");
      return;
    }
    setMobile(value);
  };

  const handleCodeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // استانداردسازی ورودی کاربر در لحظه
    const value = normalizeNumbers(e.target.value);
    
    if (error) setError("");
    if (!/^\d*$/.test(value)) return;
    if (value.length > 5) return;
    setCode(value);
  };

  // مرحله ۱: ارسال شماره موبایل به API
  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (mobile.length !== 11) {
      setError("شماره موبایل باید دقیقاً ۱۱ رقم باشد");
      return;
    }
    
    setIsLoading(true);
    setError("");
    
    try {
      const res = await fetch("/api/auth/send-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone: mobile }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || data.error || "خطا در ارسال پیامک");
      }

      setStep(2);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  // مرحله ۲: تایید کد OTP
  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (code.length !== 5) {
      setError("کد تایید باید ۵ رقم باشد");
      return;
    }

    setIsLoading(true);
    setError("");

    try {
      const res = await fetch("/api/auth/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone: mobile, code }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || data.error || "کد وارد شده نامعتبر است");
      }

      // پشتیبانی از ساختارهای مختلف ریسپانس بک‌اند (data.role یا data.user.role)
      const userRole = data.role || data.user?.role;
      const isComplete = data.isProfileComplete ?? data.user?.isProfileComplete;
      
      // در صورتی که بک‌اند در اینجا توکن را ارسال می‌کند باید آن را در لوکال استوریج با نام auth_token ذخیره کنید 
      // مثال: اگر data.token دارید -> localStorage.setItem("auth_token", data.token);

      // هدایت بر اساس نقش و وضعیت پروفایل کاربر
      if (!userRole) {
        setStep(3); // هدایت به مرحله انتخاب نقش برای کاربران جدید
      } else {
        // ذخیره نقش در لوکال استوریج در صورتی که کاربر از قبل نقش داشته باشد
        localStorage.setItem("userRole", userRole);
        
        // --- به‌روزرسانی آنی وضعیت هدر ---
        window.dispatchEvent(new Event('authStateChanged'));
        
        if (!isComplete) {
          localStorage.setItem("userRole", userRole.toLowerCase());router.push("/complete-profile");
        } else {
          router.push("/");
        }
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleRoleSelection = async (role: "doctor" | "patient") => {
  setIsLoading(true);
  setError("");

  try {
    const res = await fetch("/api/auth/set-role", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ role }),
    });

    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.error || "خطا در ثبت نقش");
    }

    // ذخیره نقش
    localStorage.setItem("userRole", role);

    // اگر بعداً نام کاربر ست نشده بود، فعلاً شماره موبایل نام نمایشی باشد
    localStorage.setItem("userName", mobile);

    // وضعیت پروفایل
    localStorage.setItem("isProfileComplete", "false");

    // بروزرسانی هدر
    window.dispatchEvent(new Event("authStateChanged"));

    router.push("/complete-profile");
  } catch (err: any) {
    setError(err.message || "خطا در ثبت نقش");
  } finally {
    setIsLoading(false);
  }
};

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-5xl rounded-[32px] shadow-lg overflow-hidden flex flex-col md:flex-row min-h-[600px]">
        
        {/* بخش راست: فرم ورود */}
        <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center relative z-10 bg-white">
          <div className="max-w-sm mx-auto w-full" dir="rtl">
            
            {/* لوگو */}
            <div className="mb-8 flex justify-center">
              <Image 
                src="/images/Logo.png" 
                alt="دکتر رزرو" 
                width={56} 
                height={56} 
                className="object-contain"
              />
            </div>

            {/* متن‌ها */}
            <h1 className="text-2xl font-bold text-slate-800 mb-2 text-right">
              {step === 1 && "به دکتر رزرو خوش آمدید"}
              {step === 2 && "تایید شماره موبایل"}
              {step === 3 && "انتخاب حساب کاربری"}
            </h1>
            <p className="text-slate-500 text-sm mb-8 leading-relaxed text-right">
              {step === 1 && "برای ورود یا ثبت نام، شماره موبایل خود را وارد کنید. کد تایید برای شما پیامک خواهد شد."}
              {step === 2 && `کد ۵ رقمی ارسال شده به شماره ${mobile} را وارد کنید.`}
              {step === 3 && "برای تکمیل ثبت‌نام، لطفاً مشخص کنید که به عنوان پزشک فعالیت می‌کنید یا بیمار هستید."}
            </p>

            {/* فرم دریافت شماره موبایل */}
            {step === 1 && (
              <form onSubmit={handleSendOtp} className="space-y-5 animate-in fade-in duration-300">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2 text-right">
                    شماره موبایل
                  </label>
                  <input
                    type="tel"
                    dir="ltr"
                    value={mobile}
                    onChange={handleMobileChange}
                    placeholder="09123456789"
                    className={`w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 transition-colors text-left tracking-wider ${
                      error 
                      ? "border-red-300 focus:border-red-500 focus:ring-red-200" 
                      : "border-slate-200 focus:border-blue-500 focus:ring-blue-100"
                    }`}
                  />
                  {error && (
                    <p className="text-red-500 text-xs mt-2 font-medium text-right">{error}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={mobile.length !== 11 || isLoading}
                  className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-medium py-3 rounded-xl transition-colors shadow-sm shadow-blue-200"
                >
                  {isLoading ? "در حال پردازش..." : "دریافت کد تایید"}
                </button>
              </form>
            )}

            {/* فرم دریافت کد تایید */}
            {step === 2 && (
              <form onSubmit={handleVerifyOtp} className="space-y-5 animate-in fade-in duration-300">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2 text-right">
                    کد تایید
                  </label>
                  <input
                    type="tel"
                    dir="ltr"
                    value={code}
                    onChange={handleCodeChange}
                    placeholder="-----"
                    className={`w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 transition-colors text-center tracking-[1em] text-lg ${
                      error 
                      ? "border-red-300 focus:border-red-500 focus:ring-red-200" 
                      : "border-slate-200 focus:border-blue-500 focus:ring-blue-100"
                    }`}
                  />
                  {error && (
                    <p className="text-red-500 text-xs mt-2 font-medium text-right">{error}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={code.length !== 5 || isLoading}
                  className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-medium py-3 rounded-xl transition-colors shadow-sm shadow-blue-200"
                >
                  {isLoading ? "در حال بررسی..." : "تایید و ورود"}
                </button>

                <div className="text-center mt-4">
                  <button
                    type="button"
                    onClick={() => {
                      setStep(1);
                      setCode("");
                      setError("");
                    }}
                    className="text-sm text-blue-600 hover:text-blue-800 transition-colors"
                  >
                    ویرایش شماره موبایل
                  </button>
                </div>
              </form>
            )}

            {/* فرم انتخاب نقش */}
            {step === 3 && (
              <div className="space-y-4 animate-in fade-in zoom-in-95 duration-300">
                <button
                  onClick={() => handleRoleSelection("patient")}
                  className="w-full bg-blue-50 border border-blue-200 hover:bg-blue-100 hover:border-blue-300 text-blue-800 font-medium py-4 rounded-xl transition-all shadow-sm flex flex-col items-center justify-center gap-1 group"
                >
                  <span className="text-lg">من بیمار هستم</span>
                  <span className="text-xs text-blue-600 font-normal group-hover:text-blue-700">
                    می‌خواهم نوبت ویزیت دریافت کنم
                  </span>
                </button>
                
                <button
                  onClick={() => handleRoleSelection("doctor")}
                  className="w-full bg-emerald-50 border border-emerald-200 hover:bg-emerald-100 hover:border-emerald-300 text-emerald-800 font-medium py-4 rounded-xl transition-all shadow-sm flex flex-col items-center justify-center gap-1 group"
                >
                  <span className="text-lg">من پزشک هستم</span>
                  <span className="text-xs text-emerald-600 font-normal group-hover:text-emerald-700">
                    می‌خواهم سیستم نوبت‌دهی خود را مدیریت کنم
                  </span>
                </button>
              </div>
            )}
            
            <p className="text-xs text-slate-400 text-center mt-6">
              با ورود و ثبت نام، <Link href="#" className="text-blue-500 hover:underline">قوانین و مقررات</Link> را می‌پذیرم.
            </p>
          </div>
        </div>

        {/* بخش چپ: تصاویر پزشکان بر اساس فیگما */}
        <div className="hidden md:flex md:w-1/2 relative items-start justify-center overflow-hidden bg-white">
           
           {/* واترمارک پس‌زمینه */}
           <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] pointer-events-none">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-96 h-96 text-blue-900">
                 <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v4h-2zm0 6h2v2h-2z" />
              </svg>
           </div>

           {/* تصاویر پله‌ای پزشکان با ابعاد دقیق فیگما */}
           <div className="relative z-10 flex items-start gap-3 mt-10">
              
              {/* پزشک ۳ (چپ - تصویر دوم فیگما | Top: 220px) */}
              <div className="relative w-[145px] h-[522px] rounded-[12px] opacity-80 overflow-hidden shrink-0 mt-[59px] shadow-[0_4px_12px_rgba(0,0,0,0.08)]">
                <Image 
                  src="/images/l.jpg" 
                  alt="پزشک" 
                  fill 
                  className="object-cover" 
                />
              </div>

              {/* پزشک ۲ (مرکز - تصویر سوم فیگما | Top: 161px) */}
              <div className="relative w-[144px] h-[521px] rounded-[12px] opacity-80 overflow-hidden shrink-0 mt-0 shadow-[0_4px_12px_rgba(0,0,0,0.08)]">
                <Image 
                  src="/images/m.jpg" 
                  alt="پزشک" 
                  fill 
                  className="object-cover" 
                />
              </div>

              {/* پزشک ۱ (راست - تصویر اول فیگما | Top: 264px) */}
              <div className="relative w-[145px] h-[521px] rounded-[12px] opacity-80 overflow-hidden shrink-0 mt-[103px] shadow-[0_4px_12px_rgba(0,0,0,0.08)]">
                <Image 
                  src="/images/r.jpg" 
                  alt="پزشک" 
                  fill 
                  className="object-cover" 
                />
              </div>

           </div>
        </div>

      </div>
    </div>
  );
}
