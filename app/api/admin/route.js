import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { connectDB } from "@/lib/mongodb";
import { Order } from "@/lib/models";

// GET — все заявки для панели администратора
export async function GET() {
  const cookieStore = await cookies();
  const role = cookieStore.get("user_role");
  if (!role || role.value !== "admin") {
    return NextResponse.json(
      { error: "Доступ только для администратора" },
      { status: 403 },
    );
  }

  await connectDB();

  const orders = await Order.find().populate("carId").populate("userId");

  return NextResponse.json({ orders });
}

// PATCH — смена статуса заявки
export async function PATCH(request) {
  const cookieStore = await cookies();
  const role = cookieStore.get("user_role");
  if (!role || role.value !== "admin") {
    return NextResponse.json(
      { error: "Доступ только для администратора" },
      { status: 403 },
    );
  }

  const { orderId, status } = await request.json();

  // админ может поставить только эти два статуса (по ТЗ)
  const allowed = ["Машина назначена", "Завершено"];
  if (!allowed.includes(status)) {
    return NextResponse.json({ error: "Недопустимый статус" }, { status: 400 });
  }

  await connectDB();

  await Order.updateOne({ _id: orderId }, { status });

  return NextResponse.json({ ok: true });
}
