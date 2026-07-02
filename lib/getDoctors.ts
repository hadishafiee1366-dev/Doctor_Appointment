import Doctor from "@/models/Doctor";
import dbConnect from "./db";

export async function getDoctors() {
  await dbConnect();

  return Doctor.find()
    .populate("userId", "fullName")
    .sort({ createdAt: -1 })
    .lean();
}

export async function getDoctor(id: string) {
  await dbConnect();

  return Doctor.findById(id)
    .populate("userId", "fullName")
    .lean();
}