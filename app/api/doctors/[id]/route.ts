// app/api/doctors/[id]/route.ts
import { NextResponse } from 'next/server';
import connectToDatabase from '@/lib/db';
import Doctor from '@/models/Doctor';

export async function GET(req: Request, { params }: { params: { id: string } }) {
  try {
    await connectToDatabase();
    const doctor = await Doctor.findById(params.id);

    if (!doctor) {
      return NextResponse.json({ message: 'پزشک یافت نشد' }, { status: 404 });
    }

    return NextResponse.json(doctor, { status: 200 });
  } catch (error) {
    return NextResponse.json({ message: 'خطای سرور' }, { status: 500 });
  }
}
