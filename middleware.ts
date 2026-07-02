// middleware.ts
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { jwtVerify } from 'jose';

const JWT_SECRET = new TextEncoder().encode(process.env.JWT_SECRET || 'fallback_secret_key_change_me');

// مسیرهایی که نیاز به لاگین دارند را اینجا مشخص کنید
const protectedRoutes = ['/payment', '/dashboard', '/profile'];

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get('auth_token')?.value;

  const isProtectedRoute = protectedRoutes.some(route => pathname.startsWith(route));

  // اگر مسیر محافظت شده است و کاربر توکن ندارد، او را به صفحه اصلی بفرست تا لاگین کند
  if (isProtectedRoute && !token) {
    return NextResponse.redirect(new URL('/', request.url));
  }

  if (token) {
    try {
      // اعتبارسنجی توکن
      const { payload } = await jwtVerify(token, JWT_SECRET);
      
      // اگر کاربر لاگین است ولی پروفایلش ناقص است (و در حال حاضر در صفحه تکمیل پروفایل نیست)
      if (!payload.isProfileComplete && pathname !== '/complete-profile') {
         // اجازه عبور موقت برای APIها می‌دهیم تا خطای ریدایرکت لوپ نخوریم
         if (!pathname.startsWith('/api')) {
             return NextResponse.redirect(new URL('/complete-profile', request.url));
         }
      }
    } catch (error) {
      // توکن نامعتبر یا منقضی شده است
      request.cookies.delete('auth_token');
      if (isProtectedRoute) {
        return NextResponse.redirect(new URL('/', request.url));
      }
    }
  }

  return NextResponse.next();
}

export const config = {
  // فیلتر کردن مسیرهای استاتیک و فایل‌های عمومی برای افزایش پرفورمنس
  matcher: ['/((?!_next/static|_next/image|favicon.ico|images|.*\\.png$).*)'],
};
