import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { User, Car } from "@/lib/models";
import bcrypt from "bcryptjs";

const CARS = [
  { name: "Kia Rio", class: "эконом", bodyType: "седан" },
  { name: "Hyundai Solaris", class: "эконом", bodyType: "седан" },
  { name: "Lada Granta", class: "эконом", bodyType: "хэтчбек" },
  { name: "Lada Largus", class: "эконом", bodyType: "минивэн" },
  { name: "Volkswagen Golf", class: "комфорт", bodyType: "хэтчбек" },
  { name: "Skoda Octavia", class: "комфорт", bodyType: "седан" },
  { name: "Hyundai Creta", class: "комфорт", bodyType: "кроссовер" },
  { name: "Kia Carnival", class: "бизнес", bodyType: "минивэн" },
  { name: "Toyota Camry", class: "бизнес", bodyType: "седан" },
  { name: "BMW X5", class: "бизнес", bodyType: "кроссовер" },
];

export async function GET() {
  try {
    await connectDB();

    // Администратор: пароль Demo27 (6 символов) короче правила "минимум 8",
    // поэтому добавляем напрямую, минуя валидацию схемы
    const hash = await bcrypt.hash("Demo27", 10);
    await User.collection.updateOne(
      { login: "Auto2027" },
      {
        $set: {
          login: "Auto2027",
          password: hash,
          fio: "Администратор Портала",
          phone: "8(900)000-00-00",
          email: "admin@avtozakaz.ru",
          role: "admin",
        },
      },
      { upsert: true },
    );

    // Автомобили добавляем, только если коллекция пуста
    const carsCount = await Car.countDocuments();
    if (carsCount === 0) {
      await Car.insertMany(CARS);
    }

    return NextResponse.json({
      ok: true,
      message: "Администратор и автомобили добавлены в базу",
    });
  } catch (error) {
    return NextResponse.json(
      { ok: false, error: String(error) },
      { status: 500 },
    );
  }
}
