import mongoose, { Schema, Document, models } from 'mongoose';

export interface IDoctor extends Document {
  userId: mongoose.Types.ObjectId; // کلید ارتباطی با کالکشن User
  medicalSystemNumber: string;     // شماره نظام پزشکی (شناسه یکتای پزشک)
  specialty: string;
  clinicName?: string;
  clinicPhone?: string;
  clinicAddress?: string;
  avatar?: string;
  status: "pending" | "approved" | "rejected";
  biography?: string;
  image?: string;
  rating?: number;
  reviews?: number;
  location?: string;
  fullAddress?: string;
  phone?: string;
  gender?: "آقا" | "خانم";
  about?: string;
  hasOnline?: boolean;
  isAvailable?: boolean;
  firstAvailableDate?: string;
  workingHours: { day: string; startTime: string; endTime: string }[];
  availableSlots: { date: string; time: string; isBooked: boolean }[];
  createdAt: Date;
  updatedAt: Date;
}

const DoctorSchema: Schema = new Schema({
  // ارجاع به مدل User برای جلوگیری از تکرار فیلدهای نام و موبایل
  userId: { 
    type: Schema.Types.ObjectId, 
    ref: 'User', 
    required: true, 
    unique: true // هر کاربر فقط یک پروفایل پزشکی دارد
  },
  medicalSystemNumber: { 
    type: String, 
    required: true, 
    unique: true 
  },
  specialty: { type: String, required: true },
  clinicName: {
  type: String,
},

clinicPhone: {
  type: String,
},

clinicAddress: {
  type: String,
},

avatar: {
  type: String,
},

status: {
  type: String,
  enum: ["pending", "approved", "rejected"],
  default: "pending",
},
  biography: { type: String },

image: {
  type: String,
  default: "/images/default-doctor.png",
},

rating: {
  type: Number,
  default: 0,
},

reviews: {
  type: Number,
  default: 0,
},

location: {
  type: String,
  default: "",
},

fullAddress: {
  type: String,
  default: "",
},

phone: {
  type: String,
  default: "",
},

gender: {
  type: String,
  enum: ["آقا", "خانم"],
},

about: {
  type: String,
  default: "",
},

hasOnline: {
  type: Boolean,
  default: false,
},

isAvailable: {
  type: Boolean,
  default: false,
},

firstAvailableDate: {
  type: String,
  default: "",
},
  workingHours: [
    {
      day: { type: String },
      startTime: { type: String },
      endTime: { type: String }
    }
  ],
  availableSlots: [
    {
      date: { type: String },
      time: { type: String },
      isBooked: { type: Boolean, default: false }
    }
  ]
}, { timestamps: true });

export default models.Doctor || mongoose.model<IDoctor>('Doctor', DoctorSchema);
