"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";

interface Appointment {
  _id: string;
  doctorId: { _id: string; fullName: string; specialty: string };
  date: string;
  time: string;
  status: "pending" | "paid" | "cancelled";
}

export default function UserDashboard() {
  const { user } = useAuth();
  const router = useRouter();
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    // جلوگیری از دسترسی کاربران لاگین نشده
    if (!user) {
      router.push("/login");
      return;
    }

    const fetchAppointments = async () => {
  try {
    const res = await fetch("/api/user/appointments", {
      credentials: "include",
    });

    if (!res.ok) {
      throw new Error("خطا در دریافت لیست نوبت‌ها");
    }

    const data = await res.json();
    setAppointments(data);
  } catch (err: any) {
    setError(err.message);
  } finally {
    setLoading(false);
  }
};

if (user) {
  fetchAppointments();
}

}, [user, router]);
  const handlePayment = async (appointmentId: string) => {
    try {
      const res = await fetch("/api/appointments/pay", {
  method: "POST",
  credentials: "include",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify({ appointmentId }),
});

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "خطا در پرداخت");

      // بروزرسانی وضعیت در UI بدون نیاز به رفرش صفحه
      setAppointments((prev) =>
        prev.map((app) =>
          app._id === appointmentId ? { ...app, status: "paid" } : app
        )
      );
      alert("پرداخت با موفقیت انجام شد.");
    } catch (err: any) {
      alert(err.message);
    }
  };

  if (loading) return <div className="text-center py-10">در حال بارگذاری...</div>;

  return (
    <div className="max-w-4xl mx-auto bg-white p-6 md:p-8 rounded-xl shadow-sm border border-gray-100">
      <h1 className="text-2xl font-bold text-gray-800 mb-6 border-b pb-4">
        پنل کاربری - نوبت‌های من
      </h1>

      {error && <p className="text-red-500 mb-4">{error}</p>}

      {appointments.length === 0 ? (
        <div className="text-center text-gray-500 py-10">
          شما هنوز هیچ نوبتی رزرو نکرده‌اید.
        </div>
      ) : (
        <div className="space-y-4">
          {appointments.map((app) => (
            <div
              key={app._id}
              className="flex flex-col md:flex-row justify-between items-center bg-gray-50 border p-4 rounded-lg"
            >
              <div className="mb-4 md:mb-0">
                <h3 className="font-bold text-lg text-gray-800">
                  دکتر {app.doctorId?.fullName || "نامشخص"}
                </h3>
                <p className="text-sm text-gray-500">{app.doctorId?.specialty}</p>
                <div className="mt-2 text-sm text-gray-700 bg-white inline-block px-3 py-1 rounded border shadow-sm">
                  تاریخ: <span className="font-semibold">{app.date}</span> | ساعت:{" "}
                  <span className="font-semibold">{app.time}</span>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <span
                  className={`px-3 py-1 rounded-full text-sm font-medium ${
                    app.status === "paid"
                      ? "bg-green-100 text-green-700"
                      : app.status === "cancelled"
                      ? "bg-red-100 text-red-700"
                      : "bg-yellow-100 text-yellow-700"
                  }`}
                >
                  {app.status === "paid"
                    ? "پرداخت شده"
                    : app.status === "cancelled"
                    ? "لغو شده"
                    : "در انتظار پرداخت"}
                </span>

                {app.status === "pending" && (
                  <button
                    onClick={() => handlePayment(app._id)}
                    className="bg-green-500 hover:bg-green-600 text-white text-sm font-bold py-2 px-4 rounded transition-colors"
                  >
                    پرداخت نوبت
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
