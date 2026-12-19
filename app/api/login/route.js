import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { connectDB } from "@/lib/mongodb";
import { User } from "@/lib/models";
import bcrypt from "bcryptjs";

export async function POST(request) {
  const { login, password } = await request.json();

  await connectDB();

  const user = await User.findOne({ login });
  if (!user) {
    return NextResponse.json(
      { error: "Неверный логин или пароль" },
      { status: 400 },
    );
  }

  const match = await bcrypt.compare(password, user.password);
  if (!match) {
    return NextResponse.json(
      { error: "Неверный логин или пароль" },
      { status: 400 },
    );
  }

  // запоминаем пользователя в cookie (простая сессия без JWT)
  const cookieStore = await cookies();
  cookieStore.set("user_id", String(user._id), { httpOnly: true, path: "/" });
  cookieStore.set("user_role", user.role, { httpOnly: true, path: "/" });

  return NextResponse.json({ ok: true, role: user.role });
}
