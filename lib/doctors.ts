// مسیر فایل: lib/doctors.ts

export interface ScheduleSlot {
  time: string;
  isAvailable: boolean;
}

export interface DailySchedule {
  date: string;
  slots: ScheduleSlot[];
}

export interface Doctor {
  id: number;
  name: string;
  specialty: string;
  rating: string;
  reviews: string;
  location: string;
  image: string;
  gender?: "آقا" | "خانم";   // جنسیت
  isAvailable?: boolean;      // دارای نوبت خالی
  hasOnline?: boolean;        // امکان مشاوره آنلاین

  // فیلدهای تکمیلی برای صفحه پروفایل
  medicalCode?: string;
  about?: string;
  fullAddress?: string;
  phone?: string;
  
  // فیلدهای نوبت‌دهی جدید
  firstAvailableDate?: string;
  schedule?: DailySchedule[];
}

export const mockDoctors: Doctor[] = [
  // ==========================================
  // بخش اول: پزشکان محبوب (آیدی ۱ تا ۴)
  // ==========================================
  {
    id: 1,
    name: 'دکتر زهرا وارسته',
    specialty: 'متخصص قلب و عروق',
    rating: '۳.۵',
    reviews: '(۱۰۵ نظر)',
    location: 'تهران',
    image: '/images/doctors/m1.png',
    medicalCode: '۱۱۲۲۳۳',
    about: 'دکتر زهرا وارسته با بیش از ۱۵ سال سابقه درخشان در زمینه تشخیص و درمان بیماری‌های قلبی و عروقی، فارغ‌التحصیل از دانشگاه علوم پزشکی تهران می‌باشند. ایشان دارای فلوشیپ اکوکاردیوگرافی هستند.',
    fullAddress: 'تهران، ونک، خیابان گاندی، کوچه بیستم، پلاک ۱۴، ساختمان پزشکان، طبقه ۳',
    phone: '۰۲۱-۸۸۷۷۶۶۵۵',
    gender: "خانم",
    isAvailable: false,  // نوبت خالی ندارد
    hasOnline: true,     // مشاوره آنلاین دارد
    schedule: [
      {
        date: "1405-04-09",
        slots: [
          { time: "۱۶:۰۰", isAvailable: false },
          { time: "۱۶:۳۰", isAvailable: false },
          { time: "۱۷:۰۰", isAvailable: false }
        ]
      },
      {
        date: "1405-04-10",
        slots: [
          { time: "۱۰:۰۰", isAvailable: false },
          { time: "۱۰:۳۰", isAvailable: false }
        ]
      }
    ]
  },
  {
    id: 2,
    name: 'دکتر علی وارسته',
    specialty: 'متخصص قلب و عروق',
    rating: '۳.۵',
    reviews: '(۱۰۵ نظر)',
    location: 'تهران',
    image: '/images/doctors/m2.png',
    medicalCode: '۴۴۵۵۶۶',
    about: 'متخصص برجسته قلب و عروق با تجربه بالا در آنژیوگرافی و درمان‌های مداخله‌ای.',
    fullAddress: 'تهران، سعادت آباد، میدان کاج، خیابان سرو شرقی، پلاک ۲',
    phone: '۰۲۱-۲۲۳۳۴۴۵۵',
    gender: "آقا",
    isAvailable: false,  // نوبت خالی ندارد
    hasOnline: true,     // مشاوره آنلاین دارد
    schedule: [
      {
        date: "1405-04-09",
        slots: [
          { time: "۱۴:۰۰", isAvailable: false },
          { time: "۱۵:۰۰", isAvailable: false }
        ]
      }
    ]
  },
  {
    id: 3,
    name: 'دکتر بهنوش حسینی',
    specialty: 'جراح گوش حلق بینی',
    rating: '۳.۵',
    reviews: '(۱۰۵ نظر)',
    location: 'تهران',
    image: '/images/doctors/m3.png',
    medicalCode: '۷۷۸۸۹۹',
    about: 'متخصص و جراح گوش، حلق، بینی و جراحی زیبایی صورت و بینی.',
    fullAddress: 'تهران، میرداماد، جنب مترو، پلاک ۱۰',
    phone: '۰۲۱-۷۷۸۸۹۹۰۰',
    gender: "خانم",
    isAvailable: false,  // نوبت خالی ندارد
    hasOnline: false,     // مشاوره آنلاین ندارد
    schedule: [
      {
        date: "1405-04-11",
        slots: [
          { time: "۱۸:۰۰", isAvailable: false }
        ]
      }
    ]
  },
  {
    id: 4,
    name: 'دکتر علی راد',
    specialty: 'متخصص ریه',
    rating: '۳.۵',
    reviews: '(۱۰۵ نظر)',
    location: 'تهران',
    image: '/images/doctors/m4.png',
    medicalCode: '۹۹۰۰۱۱',
    about: 'فوق تخصص بیماری‌های ریه و مجاری تنفسی، دارای بورد تخصصی.',
    fullAddress: 'تهران، خیابان شریعتی، بالاتر از ظفر، کوچه صادقیان',
    phone: '۰۲۱-۲۲۱۱۲۲۳۳',
    gender: "آقا",
    isAvailable: true,  // نوبت خالی دارد
    hasOnline: true,     // مشاوره آنلاین دارد
    firstAvailableDate: 'سه‌شنبه ۱۰ تیر',
    schedule: [
      {
        date: "1405-04-09",
        slots: [
          { time: "۱۶:۰۰", isAvailable: false },
          { time: "۱۶:۳۰", isAvailable: false }
        ]
      },
      {
        date: "1405-04-10",
        slots: [
          { time: "۱۰:۰۰", isAvailable: true },
          { time: "۱۰:۳۰", isAvailable: false },
          { time: "۱۱:۰۰", isAvailable: true }
        ]
      },
      {
        date: "1405-04-11",
        slots: [
          { time: "۱۵:۰۰", isAvailable: true },
          { time: "۱۶:۰۰", isAvailable: true }
        ]
      }
    ]
  },

  // ==========================================
  // بخش دوم: پزشکان جدید (آیدی ۵ تا ۸)
  // ==========================================
  {
    id: 5,
    name: 'دکتر لعیا زنگنه',
    specialty: 'متخصص قلب و عروق',
    rating: '۳.۵',
    reviews: '(۱۰۵ نظر)',
    location: 'تهران',
    image: "/images/doctors/doc-1.jpg",
    medicalCode: '۲۲۳۳۴۴',
    about: 'متخصص قلب و عروق با سابقه طولانی در اکوکاردیوگرافی و کنترل فشار خون.',
    fullAddress: 'تهران، نیاوران، خیابان باهنر، ساختمان پزشکان پارس',
    phone: '۰۲۱-۲۲۷۷۶۶۵۵',
    gender: "خانم",
    isAvailable: true,  // نوبت خالی دارد
    hasOnline: true,     // مشاوره آنلاین دارد
    firstAvailableDate: 'دوشنبه ۰۹ تیر',
    schedule: [
      {
        date: "1405-04-09",
        slots: [
          { time: "۱۷:۰۰", isAvailable: false },
          { time: "۱۷:۳۰", isAvailable: true },
          { time: "۱۸:۰۰", isAvailable: true }
        ]
      },
      {
        date: "1405-04-12",
        slots: [
          { time: "۰۹:۰۰", isAvailable: true },
          { time: "۰۹:۳۰", isAvailable: true }
        ]
      }
    ]
  },
  {
    id: 6,
    name: 'دکتر یاشار پناهی',
    specialty: 'متخصص روانشناس بالینی',
    rating: '۳.۰',
    reviews: '(۱۰۰ نظر)',
    location: 'تهران',
    image: "/images/doctors/doc-2.jpg",
    medicalCode: '۳۳۴۴۵۵',
    about: 'روانشناس بالینی و مشاور خانواده، متخصص در درمان اختلالات اضطرابی و افسردگی.',
    fullAddress: 'تهران، بلوار کشاورز، تقاطع جمالزاده، پلاک ۲۰',
    phone: '۰۲۱-۶۶۵۵۴۴۳۳',
    gender: "آقا",
    isAvailable: false,  // نوبت خالی ندارد
    hasOnline: false,     // مشاوره آنلاین ندارد
    schedule: [
      {
        date: "1405-04-09",
        slots: [
          { time: "۰۸:۰۰", isAvailable: false },
          { time: "۰۹:۰۰", isAvailable: false }
        ]
      }
    ]
  },
  {
    id: 7,
    name: 'دکتر زهرا سعادتی',
    specialty: 'متخصص گوش و حلق و بینی',
    rating: '۳.۵',
    reviews: '(۲۵۰ نظر)',
    location: 'تهران',
    image: "/images/doctors/doc-3.jpg",
    medicalCode: '۴۴۵۵۶۶',
    about: 'متخصص جراحی زیبایی بینی و صورت، عضو انجمن جراحان گوش و حلق و بینی ایران.',
    fullAddress: 'تهران، پاسداران، گلستان دوم، پلاک ۵',
    phone: '۰۲۱-۲۲۸۸۹۹۷۷',
    gender: "خانم",
    isAvailable: false,  // نوبت خالی ندارد
    hasOnline: true,     // مشاوره آنلاین دارد
    schedule: [
      {
        date: "1405-04-10",
        slots: [
          { time: "۱۶:۰۰", isAvailable: false }
        ]
      }
    ]
  },
  {
    id: 8,
    name: 'دکتر ماهان گروسی',
    specialty: 'فوق متخصص دندانپزشکی',
    rating: '۳.۵',
    reviews: '(۲۵۰ نظر)',
    location: 'تهران',
    image: "/images/doctors/doc-4.jpg",
    medicalCode: '۵۵۶۶۷۷',
    about: 'فوق متخصص جراحی فک و صورت و ایمپلنت با استفاده از جدیدترین تکنولوژی‌های روز دنیا.',
    fullAddress: 'تهران، شهرک غرب، بلوار فرحزادی، ساختمان پزشکان آتیه',
    phone: '۰۲۱-۸۸۳۳۲۲۱۱',
    gender: "آقا",
    isAvailable: false,  // نوبت خالی ندارد
    hasOnline: true,     // مشاوره آنلاین دارد
    schedule: [
      {
        date: "1405-04-09",
        slots: [
          { time: "۱۱:۰۰", isAvailable: false },
          { time: "۱۲:۰۰", isAvailable: false }
        ]
      }
    ]
  },
];

// تابع کمکی برای یافتن پزشک بر اساس ID 
// (با پشتیبانی از استرینگ تا خطاهای دریافت پارامتر از URL رخ ندهد)
export function getDoctorById(id: number | string): Doctor | undefined {
  return mockDoctors.find(doctor => doctor.id === Number(id));
}
