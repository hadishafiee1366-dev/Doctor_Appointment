"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

interface AppointmentData {
  appointmentId: string;
  date: string;
  time: string;
  price: number;
}

export default function PaymentPage() {
  const router = useRouter();
  const { user } = useAuth();

  const [appointment, setAppointment] =
    useState<AppointmentData | null>(null);

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const data = sessionStorage.getItem("pendingAppointment");

    if (!data) {
      router.replace("/");
      return;
    }

    setAppointment(JSON.parse(data));
  }, [router]);

  const handlePayment = async () => {
  if (!appointment) return;

  setLoading(true);

  try {
    const res = await fetch("/api/appointments/pay", {
      method: "POST",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        appointmentId: appointment.appointmentId,
      }),
    });

    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.message || "خطا در پرداخت");
    }

    sessionStorage.removeItem("pendingAppointment");

    alert("پرداخت با موفقیت انجام شد.");

    router.replace("/dashboard");
  } catch (err: any) {
    alert(err.message);
  } finally {
    setLoading(false);
  }
};

  if (!appointment) return null;

  return (
    <div className="min-h-screen bg-slate-50 py-10">
      <div className="max-w-xl mx-auto bg-white rounded-2xl shadow border border-slate-200 p-8">

        <h1 className="text-2xl font-bold mb-8 text-slate-800">
          پرداخت نوبت
        </h1>

        <div className="space-y-5">

          <div className="flex justify-between">
            <span>کاربر</span>
            <span>
              {user?.fullName ||
                user?.displayName ||
                user?.mobile}
            </span>
          </div>

          <div className="flex justify-between">
            <span>تاریخ</span>
            <span>{appointment.date}</span>
          </div>

          <div className="flex justify-between">
            <span>ساعت</span>
            <span>{appointment.time}</span>
          </div>

          <div className="flex justify-between font-bold text-lg">
            <span>مبلغ</span>
            <span>
              {appointment.price.toLocaleString("fa-IR")} تومان
            </span>
          </div>

        </div>

        <button
          onClick={handlePayment}
          disabled={loading}
          className="w-full mt-8 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl"
        >
          {loading
            ? "در حال ثبت..."
            : "پرداخت (شبیه سازی)"}
        </button>

      </div>
    </div>
  );
}