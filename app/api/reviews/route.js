import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { connectDB } from "@/lib/mongodb";
import { Order, Review } from "@/lib/models";

export async function POST(request) {
  const cookieStore = await cookies();
  const userId = cookieStore.get("user_id");
  if (!userId) {
    return NextResponse.json(
      { error: "Требуется вход в систему" },
      { status: 401 },
    );
  }

  const { orderId, text } = await request.json();

  await connectDB();

  // заявка должна существовать и принадлежать этому пользователю
  const order = await Order.findOne({ _id: orderId, userId: userId.value });
  if (!order) {
    return NextResponse.json({ error: "Заявка не найдена" }, { status: 404 });
  }

  // отзыв можно оставить только по завершённой аренде (по ТЗ)
  if (order.status !== "Завершено") {
    return NextResponse.json(
      { error: "Отзыв можно оставить только после завершения аренды" },
      { status: 400 },
    );
  }

  // один отзыв на заявку
  const existing = await Review.findOne({ orderId });
  if (existing) {
    return NextResponse.json(
      { error: "Отзыв на эту заявку уже оставлен" },
      { status: 400 },
    );
  }

  await Review.create({ orderId, userId: userId.value, text });

  return NextResponse.json({ ok: true });
}
