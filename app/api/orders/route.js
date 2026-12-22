import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { connectDB } from "@/lib/mongodb";
import { Order } from "@/lib/models";

// POST — создание заявки (вызывает страница /orders/new)
export async function POST(request) {
  const cookieStore = await cookies();
  const userId = cookieStore.get("user_id");
  if (!userId) {
    return NextResponse.json(
      { error: "Требуется вход в систему" },
      { status: 401 },
    );
  }

  const { carId, startDate, receiptMethod, paymentMethod } =
    await request.json();

  await connectDB();

  await Order.create({
    userId: userId.value,
    carId,
    startDate,
    receiptMethod,
    paymentMethod,
    status: "Новая",
  });

  return NextResponse.json({ ok: true });
}

// GET — список заявок (вызывает страница «Мои заявки»)
export async function GET() {
  const cookieStore = await cookies();
  const userId = cookieStore.get("user_id");
  if (!userId) {
    return NextResponse.json(
      { error: "Требуется вход в систему" },
      { status: 401 },
    );
  }

  await connectDB();

  const orders = await Order.find({ userId: userId.value }).populate("carId");

  return NextResponse.json({ orders });
}
