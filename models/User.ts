// models/User.ts
import mongoose, { Schema, Document } from "mongoose";

export interface IUser extends Document {
  mobile: string;

  firstName?: string;
  lastName?: string;
  fullName?: string;

  nationalCode?: string;

  gender?: "male" | "female";

  birthDate?: Date;

  role?: "doctor" | "patient";

  isProfileComplete: boolean;

  otp?: string;
  otpExpiry?: Date;

  createdAt: Date;
  updatedAt: Date;
}

const UserSchema: Schema = new Schema(
  {
    mobile: {
      type: String,
      required: true,
      unique: true,
    },

    firstName: {
      type: String,
      trim: true,
    },

    lastName: {
      type: String,
      trim: true,
    },

    fullName: {
      type: String,
      trim: true,
    },

    nationalCode: {
      type: String,
      trim: true,
    },

    gender: {
      type: String,
      enum: ["male", "female"],
    },

    birthDate: {
      type: Date,
    },

    role: {
      type: String,
      enum: ["doctor", "patient"],
    },

    isProfileComplete: {
      type: Boolean,
      default: false,
    },

    otp: {
      type: String,
    },

    otpExpiry: {
      type: Date,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.models.User ||
  mongoose.model<IUser>("User", UserSchema);