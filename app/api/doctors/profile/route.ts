// app/api/doctor/profile/route.ts
import { NextRequest, NextResponse } from "next/server";
import dbConnect from "@/lib/db"; // آدرس‌دهی بر اساس اصلاحات قبلی شما
import User from "@/models/User";
import Doctor from "@/models/Doctor";
import jwt from "jsonwebtoken";
import { cookies } from "next/headers";

// --- متد GET برای دریافت اطلاعات و نمایش در فرم ---
export async function GET(req: NextRequest) {
  try {
    await dbConnect();

    // ۱. بررسی احراز هویت کاربر از طریق کوکی
    const cookieStore = await cookies();
    const token = cookieStore.get("auth_token")?.value;

    if (!token) {
      return NextResponse.json({ error: "دسترسی غیرمجاز. لطفاً وارد شوید." }, { status: 401 });
    }

    // ۲. رمزگشایی توکن و استخراج اطلاعات
    const decoded = jwt.verify(
  token,
  process.env.JWT_SECRET as string
) as {
  userId: string;
  role: string;
};
    const userId = decoded.userId;

    // ۳. بررسی دسترسی: فقط نقش پزشک مجاز است
    if (decoded.role !== "doctor") {
      return NextResponse.json({ error: "شما دسترسی لازم برای این عملیات را ندارید." }, { status: 403 });
    }

    // ۴. دریافت اطلاعات از دیتابیس
    const user = await User.findById(userId).lean();
    const doctor = await Doctor.findOne({ userId: userId }).lean();

    if (!user) {
      return NextResponse.json({ error: "کاربر یافت نشد." }, { status: 404 });
    }

    // ۵. آماده‌سازی داده‌ها برای ارسال به کلاینت
    const profileData = {
      firstName: user.firstName || "",
      lastName: user.lastName || "",
      nationalCode: user.nationalCode || "",
      gender: user.gender || "male",
      medicalSystemNumber: doctor?.medicalSystemNumber || "",
      specialty: doctor?.specialty || "",
      biography: doctor?.biography || "",
    };

    return NextResponse.json(profileData, { status: 200 });
  } catch (error: any) {
    console.error("خطا در دریافت پروفایل پزشک:", error);
    return NextResponse.json(
      { error: "خطایی در سرور رخ داد. لطفاً مجدداً تلاش کنید." },
      { status: 500 }
    );
  }
}

// --- متد PUT برای ذخیره اطلاعات (دقیقا کد خودتان بدون تغییر) ---
export async function PUT(req: NextRequest) {
  try {
    await dbConnect();

    // ۱. بررسی احراز هویت کاربر از طریق کوکی
    const cookieStore = await cookies();
    const token = cookieStore.get("auth_token")?.value;

    if (!token) {
      return NextResponse.json({ error: "دسترسی غیرمجاز. لطفاً وارد شوید." }, { status: 401 });
    }

    // ۲. رمزگشایی توکن و استخراج اطلاعات
    const decoded = jwt.verify(
  token,
  process.env.JWT_SECRET as string
) as {
  userId: string;
  role: string;
};

const userId = decoded.userId;

    // ۳. بررسی دسترسی: فقط نقش پزشک مجاز است
    if (decoded.role !== "doctor") {
      return NextResponse.json({ error: "شما دسترسی لازم برای این عملیات را ندارید." }, { status: 403 });
    }

    // ۴. دریافت اطلاعات از کلاینت
    const body = await req.json();
    const {
      firstName,
      lastName,
      nationalCode,
      gender,
      medicalSystemNumber, // شماره نظام پزشکی
      specialty,           // تخصص
      biography,           // بیوگرافی (اختیاری)
    } = body;

    // اعتبارسنجی فیلدهای ضروری
    if (!firstName || !lastName || !nationalCode || !medicalSystemNumber || !specialty) {
      return NextResponse.json({ error: "لطفاً تمامی فیلدهای ضروری را پر کنید." }, { status: 400 });
    }

    const fullName = `${firstName} ${lastName}`;

    // ۵. به‌روزرسانی اطلاعات هویتی در کالکشن User
    const updatedUser = await User.findByIdAndUpdate(
      userId,
      {
        firstName,
        lastName,
        fullName,
        nationalCode,
        gender,
        isProfileComplete: true, // مارک کردن پروفایل به عنوان تکمیل شده
      },
      { new: true }
    );

    if (!updatedUser) {
      return NextResponse.json({ error: "کاربر یافت نشد." }, { status: 404 });
    }

    // ۶. ایجاد یا به‌روزرسانی اطلاعات تخصصی در کالکشن Doctor
    // فیلدهای mobile و fullName حذف شدند چون در User هستند
    const updatedDoctor = await Doctor.findOneAndUpdate(
      { userId: userId }, // جستجو بر اساس شناسه کاربری
      {
        medicalSystemNumber,
        specialty,
        biography,
      },
      { new: true, upsert: true } // upsert: true باعث می‌شود اگر داکیومنت نبود، ساخته شود
    );

    // ۷. تولید مجدد توکن با وضعیت isProfileComplete: true
    const newToken = jwt.sign(
  {
    userId: updatedUser._id,
    mobile: updatedUser.mobile,
    role: updatedUser.role,
    fullName: updatedUser.fullName,
    isProfileComplete: true,
  },
  process.env.JWT_SECRET as string,
  {
    expiresIn: "7d",
  }
);

    const response = NextResponse.json(
      { 
        message: "پروفایل پزشک با موفقیت تکمیل شد.", 
        doctor: updatedDoctor 
      },
      { status: 200 }
    );

    // ۸. جایگذاری توکن جدید در کوکی‌ها
    response.cookies.set({
      name: "auth_token",
      value: newToken,
      httpOnly: true,
      path: "/",
      maxAge: 7 * 24 * 60 * 60, // ۷ روز
    });

    return response;
  } catch (error: any) {
    console.error("خطا در بروزرسانی پروفایل پزشک:", error);
    return NextResponse.json(
      { error: "خطایی در سرور رخ داد. لطفاً مجدداً تلاش کنید." },
      { status: 500 }
    );
  }
}
