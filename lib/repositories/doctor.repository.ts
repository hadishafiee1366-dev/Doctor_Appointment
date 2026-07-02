import dbConnect from "@/lib/db";
import Doctor from "@/models/Doctor";
import User from "@/models/User";

export interface ScheduleSlot {
  time: string;
  isAvailable: boolean;
}

export interface DailySchedule {
  date: string;
  slots: ScheduleSlot[];
}

export interface DoctorCardData {
  id: string;

  name: string;

  specialty: string;

  rating: string;

  reviews: string;

  location: string;

  image: string;

  gender?: "آقا" | "خانم";

  isAvailable?: boolean;

  hasOnline?: boolean;

  medicalCode?: string;

  about?: string;

  fullAddress?: string;

  phone?: string;

  firstAvailableDate?: string;

  schedule?: DailySchedule[];
}

function mapDoctor(doc: any): DoctorCardData {
  const days: Record<string, any[]> = {};

  (doc.availableSlots || []).forEach((slot: any) => {
    if (!days[slot.date]) days[slot.date] = [];

    days[slot.date].push({
      time: slot.time,
      isAvailable: !slot.isBooked,
    });
  });

  return {
    id: doc._id.toString(),

    name: doc.userId?.fullName || "",

    specialty: doc.specialty,

    rating: String(doc.rating ?? 0),

    reviews: `(${doc.reviews ?? 0} نظر)`,

    location: doc.location,

    image: doc.image,

    gender: doc.gender,

    isAvailable: doc.isAvailable,

    hasOnline: doc.hasOnline,

    medicalCode: doc.medicalSystemNumber,

    about: doc.biography,

    fullAddress: doc.fullAddress,

    phone: doc.phone,

    firstAvailableDate: doc.firstAvailableDate,

    schedule: Object.entries(days).map(([date, slots]) => ({
      date,
      slots,
    })),
  };
}

export async function getAllDoctors() {
  await dbConnect();

  const doctors = await Doctor.find({})
    .populate({
      path: "userId",
      model: User,
    })
    .lean();

  return doctors.map(mapDoctor);
}

export async function getDoctor(id: string) {
  await dbConnect();

  const doctor = await Doctor.findById(id)
    .populate({
      path: "userId",
      model: User,
    })
    .lean();

  if (!doctor) return null;

  return mapDoctor(doctor);
}

export async function getLatestDoctors(limit = 8) {
  await dbConnect();

  const doctors = await Doctor.find({})
    .sort({ createdAt: -1 })
    .limit(limit)
    .populate({
      path: "userId",
      model: User,
    })
    .lean();

  return doctors.map(mapDoctor);
}