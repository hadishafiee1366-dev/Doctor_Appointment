"use client";

import { useAuth } from "@/context/AuthContext";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();

  const { user, logout } = useAuth();

  const profileTitle =
    user?.fullName?.trim() ||
    user?.displayName ||
    user?.mobile ||
     "پروفایل من";

  const isLoggedIn = !!user;

  const handleLogout = async () => {
    await logout();
    router.push("/");
  };

  const getLinkClassName = (path: string) => {
    const isActive = path === "/" ? pathname === "/" : pathname.startsWith(path);
    return `text-sm font-medium transition-colors hover:text-blue-600 ${
      isActive ? "text-blue-600 font-bold" : "text-gray-600"
    }`;
  };

  return (
    <header
      className="w-full bg-white border-b border-gray-100 py-4 z-50 relative"
      dir="rtl"
    >
      <div className="container mx-auto px-4 flex items-center justify-between">
        <Link
          href="/"
          className="flex items-center gap-2 select-none transition-opacity hover:opacity-80"
        >
          <Image
            src="/images/logo-icon.png"
            alt="دکتر رزرو"
            width={32}
            height={32}
            className="object-contain"
          />
          <span className="text-xl font-bold text-slate-800">
            دکتر <span className="text-blue-600">رزرو</span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          <Link href="/" className={getLinkClassName("/")}>
            صفحه اصلی
          </Link>

          <Link href="/doctor" className={getLinkClassName("/doctor")}>
            لیست پزشکان
          </Link>

          <Link href="/faq" className={getLinkClassName("/faq")}>
            سوالات متداول
          </Link>

          <Link href="/about" className={getLinkClassName("/about")}>
            درباره ما
          </Link>

          <Link href="/contact" className={getLinkClassName("/contact")}>
            تماس با ما
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          {isLoggedIn ? (
            <>
              <Link
                   href="/complete-profile"
                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl transition-colors font-medium text-sm"
>
                    {profileTitle}
                    </Link>

              <button
                onClick={handleLogout}
                className="border border-gray-300 hover:bg-gray-100 text-gray-700 px-4 py-2 rounded-xl transition-colors font-medium text-sm"
              >
                خروج
              </button>
            </>
          ) : (
            <Link
              href="/login"
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl transition-colors font-medium text-sm"
            >
              ورود / ثبت نام
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}