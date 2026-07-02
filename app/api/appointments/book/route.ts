// app/api/appointments/book/route.ts
import { NextResponse } from 'next/server';
import connectToDatabase from '@/lib/db';
import Appointment from '@/models/Appointment';
import Doctor from '@/models/Doctor';
import { getAuthUser } from '@/lib/getAuthUser';

export async function POST(req: Request) {
  try {
    const user = getAuthUser(req);
    if (!user) return NextResponse.json({ message: 'عدم دسترسی' }, { status: 401 });

    const { doctorId, date, time } = await req.json();
    await connectToDatabase();

    // بررسی وجود پزشک و خالی بودن زمان
    const doctor = await Doctor.findById(doctorId);
    if (!doctor) return NextResponse.json({ message: 'پزشک یافت نشد' }, { status: 404 });

    const slotIndex = doctor.availableSlots.findIndex(
  (slot: {
    date: string;
    time: string;
    isBooked: boolean;
  }) =>
    slot.date === date &&
    slot.time === time &&
    !slot.isBooked
);

    if (slotIndex === -1) {
      return NextResponse.json({ message: 'این زمان قبلا رزرو شده است' }, { status: 400 });
    }

    // ثبت نوبت
   const appointment = await Appointment.create({
      userId: user.userId,
      doctorId,
      date,
      time,
      status: "pending",
});

return NextResponse.json(
{
success:true,
appointment
},
{status:201}
);

    // پر کردن زمان در لیست پزشک
    doctor.availableSlots[slotIndex].isBooked = true;
    await doctor.save();

    return NextResponse.json({ message: 'نوبت با موفقیت رزرو شد', appointment }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ message: 'خطای سرور' }, { status: 500 });
  }
}
