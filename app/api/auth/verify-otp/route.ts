import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import connectToDatabase from '@/lib/mongodb';
import User from '@/models/User';
import { SignJWT } from 'jose';

const JWT_SECRET = new TextEncoder().encode(process.env.JWT_SECRET || 'fallback_secret_key_change_me');

export async function POST(request: Request) {
  try {
    const { phone: mobile, code: otp } = await request.json();

    await connectToDatabase();
    const user = await User.findOne({ mobile });

    if (!user || String(user.otp) !== String(otp)) {
      return NextResponse.json({ error: 'کد تایید اشتباه است' }, { status: 400 });
    }

    if (new Date() > new Date(user.otpExpiry!)) {
      return NextResponse.json({ error: 'کد تایید منقضی شده است' }, { status: 400 });
    }

    // پاک کردن OTP پس از استفاده موفق
    user.otp = undefined;
    user.otpExpiry = undefined;
    await user.save();

    // تولید JWT
    const token = await new SignJWT({
      userId: user._id.toString(),
      mobile: user.mobile,
      role: user.role,
      isProfileComplete: user.isProfileComplete
    })
      .setProtectedHeader({ alg: 'HS256' })
      .setExpirationTime('7d') // اعتبار ۷ روز
      .sign(JWT_SECRET);

    // تنظیم HttpOnly Cookie
    const cookieStore = await cookies(); // اضافه شدن await
    cookieStore.set({
      name: 'auth_token',
      value: token,
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 7 * 24 * 60 * 60,
    });

    // اضافه شدن role به خروجی برای هدایت به مرحله «انتخاب نقش» در فرانت‌اند
    return NextResponse.json({
    success:true,

    role:user.role,

    isProfileComplete:user.isProfileComplete,

    user:{
        id:user._id,

        mobile:user.mobile,

        role:user.role,

        isProfileComplete:user.isProfileComplete
    }

},{status:200});
    
  } catch (error) {
    return NextResponse.json({ error: 'خطا در سرور' }, { status: 500 });
  }
}
