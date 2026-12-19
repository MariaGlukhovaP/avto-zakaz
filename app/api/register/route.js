import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { User } from "@/lib/models";
import bcrypt from "bcryptjs";

export async function POST(request) {
  const { login, password, fio, phone, email } = await request.json();

  await connectDB();

  // логин должен быть уникальным (по ТЗ)
  const existing = await User.findOne({ login });
  if (existing) {
    return NextResponse.json(
      { error: "Такой логин уже занят" },
      { status: 400 },
    );
  }

  const hash = await bcrypt.hash(password, 10);

  await User.create({ login, password: hash, fio, phone, email, role: "user" });

  return NextResponse.json({ ok: true });
}
