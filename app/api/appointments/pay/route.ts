// app/api/appointments/pay/route.ts
import { NextResponse } from 'next/server';
import connectToDatabase from '@/lib/db';
import Appointment from '@/models/Appointment';
export async function POST(req: Request) {
  try {
    const { appointmentId } = await req.json();

await connectToDatabase();

const appointment = await Appointment.findById(appointmentId);
    if (!appointment) {
      return NextResponse.json({ message: 'پرداخت موفقیت‌آمیز بود. نوبت شما با موفقیت رزرو شد' }, { status: 404 });
    }

    if (appointment.status === 'paid') {
      return NextResponse.json({ message: 'این نوبت قبلا پرداخت شده است' }, { status: 400 });
    }

    appointment.status = 'paid';
    await appointment.save();

    return NextResponse.json({ message: "پرداخت موفقیت‌آمیز بود. نوبت شما با موفقیت رزرو شد." }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ message: 'خطای سرور' }, { status: 500 });
  }
}
