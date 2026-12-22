"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function HomePage() {
  const [cars, setCars] = useState([]);
  const [role, setRole] = useState("guest");

  useEffect(() => {
    async function load() {
      const res = await fetch("/api/cars");
      const data = await res.json();
      setCars(data.cars);

      const res2 = await fetch("/api/orders");
      const data2 = await res2.json();
      if (!data2.error) {
        const res3 = await fetch("/api/admin");
        const data3 = await res3.json();
        if (!data3.error) {
          setRole("admin");
        } else {
          setRole("user");
        }
      }
    }
    load();
  }, []);

  async function logout() {
    await fetch("/api/logout", { method: "POST" });
    setRole("guest");
  }

  return (
    <div className="home">
      <div className="topbar">
        <h1>АвтоЗаказ</h1>
        <div className="nav">
          {role === "guest" && (
            <>
              <Link href="/login">Войти</Link>
              <Link href="/register">Регистрация</Link>
            </>
          )}
          {role === "user" && (
            <>
              <Link href="/orders/new">Новая заявка</Link>
              <Link href="/orders">Мои заявки</Link>
              <button className="btn" onClick={logout}>
                Выйти
              </button>
            </>
          )}
          {role === "admin" && (
            <>
              <Link href="/admin">Панель администратора</Link>
              <button className="btn" onClick={logout}>
                Выйти
              </button>
            </>
          )}
        </div>
      </div>

      <h2>Каталог автомобилей</h2>

      <div className="catalog">
        {cars.map((car) => (
          <div key={car._id} className="car-card">
            <h3>{car.name}</h3>
            <p>Класс: {car.class}</p>
            <p>Кузов: {car.bodyType}</p>
            <p>{car.isAvailable ? "Свободна" : "Занята"}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
