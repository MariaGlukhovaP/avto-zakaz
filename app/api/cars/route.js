import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { Car } from "@/lib/models";

export async function GET() {
  try {
    await connectDB();

    const cars = await Car.find();

    return NextResponse.json({ cars });
  } catch (error) {
    return NextResponse.json(
      { ok: false, error: String(error) },
      { status: 500 },
    );
  }
}
