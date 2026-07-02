import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import User from '@/models/User';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    // دریافت شماره موبایل (پشتیبانی از هر دو کلید mobile یا phone در کلاینت)
    const rawMobile = body.mobile || body.phone;

    if (!rawMobile) {
      return NextResponse.json({ error: 'شماره موبایل نامعتبر است' }, { status: 400 });
    }

    // نرمال‌سازی در بک‌اند: تبدیل به استرینگ، حذف فاصله‌ها و تبدیل قطعی اعداد فارسی/عربی به انگلیسی
    const mobile = String(rawMobile)
      .replace(/[۰-۹]/g, (d) => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d).toString())
      .replace(/[٠-٩]/g, (d) => '٠١٢٣٤٥٦٧٨٩'.indexOf(d).toString())
      .trim();

    // بررسی فرمت: باید دقیقاً با 09 شروع شود و ۱۱ رقم باشد
    if (!/^09\d{9}$/.test(mobile)) {
      return NextResponse.json({ error: 'شماره موبایل نامعتبر است' }, { status: 400 });
    }

    await dbConnect();

    // تولید کد تایید ۵ رقمی تصادفی
    const otp = Math.floor(10000 + Math.random() * 90000).toString();
    // زمان انقضا: ۵ دقیقه دیگر
    const otpExpires = new Date(Date.now() + 5 * 60 * 1000);

    // به‌روزرسانی یا ایجاد کاربر جدید در دیتابیس
    await User.findOneAndUpdate(
      { mobile },
      { mobile, otp, otpExpires },
      { upsert: true, returnDocument: 'after' }
    );

    // --- بخش ارسال پیامک از طریق SMS.ir ---
    const smsirApiKey = process.env.SMSIR_API_KEY;
    const templateId = process.env.SMSIR_TEMPLATE_ID;

    if (!smsirApiKey || !templateId) {
      console.error("SMS.ir API Key or Template ID is missing in .env");
      return NextResponse.json({ error: 'خطای تنظیمات سرور' }, { status: 500 });
    }

    const smsResponse = await fetch('https://api.sms.ir/v1/send/verify', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'text/plain',
        'x-api-key': smsirApiKey,
      },
      body: JSON.stringify({
        mobile: mobile,
        templateId: Number(templateId),
        parameters: [
          {
            name: "code",
            value: String(otp)
          }
        ]
      }),
    });

    if (!smsResponse.ok) {
      const errorData = await smsResponse.text();
      console.error("SMS.ir Error:", errorData);
      return NextResponse.json({ error: 'خطا در ارسال پیامک' }, { status: 500 });
    }

    // چاپ در کنسول برای راحتی شما در محیط توسعه
    console.log(`OTP for ${mobile} is: ${otp}`);

    return NextResponse.json({ message: 'کد تایید ارسال شد' }, { status: 200 });

  } catch (error) {
    console.error('Send OTP Error:', error);
    return NextResponse.json({ error: 'خطای داخلی سرور' }, { status: 500 });
  }
}
