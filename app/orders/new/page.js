"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function NewOrderPage() {
  const router = useRouter();
  const [cars, setCars] = useState([]);
  const [form, setForm] = useState({
    carId: "",
    startDate: "",
    receiptMethod: "самовывоз",
    paymentMethod: "при получении",
  });
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadCars() {
      const res = await fetch("/api/cars");
      const data = await res.json();
      setCars(data.cars);
    }
    loadCars();
  }, []);

  function onChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function onSubmit(e) {
    e.preventDefault();
    setError("");

    if (!form.carId) return setError("Выберите автомобиль");
    if (!form.startDate) return setError("Укажите дату и время начала аренды");

    const res = await fetch("/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const data = await res.json();

    if (data.error) {
      setError(data.error);
      return;
    }

    router.push("/orders");
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      <h1>Новая заявка</h1>

      <label>
        Автомобиль
        <select name="carId" value={form.carId} onChange={onChange}>
          <option value="">— выберите автомобиль —</option>
          {cars.map((car) => (
            <option key={car._id} value={car._id}>
              {car.name} ({car.class}, {car.bodyType})
            </option>
          ))}
        </select>
      </label>

      <label>
        Дата и время начала аренды
        <input
          type="datetime-local"
          name="startDate"
          value={form.startDate}
          onChange={onChange}
        />
      </label>

      <label>
        Способ получения
        <select
          name="receiptMethod"
          value={form.receiptMethod}
          onChange={onChange}
        >
          <option value="самовывоз">Самовывоз из пункта выдачи</option>
          <option value="доставка по адресу">Доставка по адресу</option>
        </select>
      </label>

      <label>
        Способ оплаты
        <select
          name="paymentMethod"
          value={form.paymentMethod}
          onChange={onChange}
        >
          <option value="при получении">При получении</option>
          <option value="переводом по СБП">Переводом по СБП</option>
        </select>
      </label>

      {error && <p className="error">{error}</p>}

      <button className="btn" type="submit">
        Отправить
      </button>
    </form>
  );
}
