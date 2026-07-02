// app/layout.tsx
import './globals.css';
import { AuthProvider } from '@/context/AuthContext';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'سامانه رزرو نوبت پزشک',
  description: 'رزرو آنلاین نوبت پزشکان',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" dir="rtl">
      <body>
        <AuthProvider>
          <Header />
          
          {/* محتوای اصلی صفحات */}
          <main className="min-h-screen container mx-auto px-4 py-8">
            {children}
          </main>
          
          {/* فوتر که در تمامی صفحات نمایش داده می‌شود */}
          <Footer />
          
        </AuthProvider>
      </body>
    </html>
  );
}
