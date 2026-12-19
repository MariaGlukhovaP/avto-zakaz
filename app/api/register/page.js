"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    login: "",
    password: "",
    fio: "",
    phone: "",
    email: "",
  });
  const [error, setError] = useState("");

  function onChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function onSubmit(e) {
    e.preventDefault();
    setError("");

    // проверки по ТЗ
    if (!/^[A-Za-z0-9]{6,}$/.test(form.login))
      return setError("Логин: латиница и цифры, не менее 6 символов");
    if (form.password.length < 8)
      return setError("Пароль: не менее 8 символов");
    if (!/^[А-ЯЁа-яё\s]+$/.test(form.fio))
      return setError("ФИО: кириллица и пробелы");
    if (!/^8\(\d{3}\)\d{3}-\d{2}-\d{2}$/.test(form.phone))
      return setError("Телефон в формате 8(XXX)XXX-XX-XX");
    if (!/^\S+@\S+\.\S+$/.test(form.email))
      return setError("Некорректный email");

    const res = await fetch("/api/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const data = await res.json();

    if (data.error) {
      setError(data.error);
      return;
    }

    router.push("/login");
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      <h1>Регистрация</h1>

      <label>
        Логин
        <input
          name="login"
          value={form.login}
          onChange={onChange}
          placeholder="ivan123"
        />
      </label>
      <label>
        Пароль
        <input
          name="password"
          type="password"
          value={form.password}
          onChange={onChange}
        />
      </label>
      <label>
        ФИО
        <input
          name="fio"
          value={form.fio}
          onChange={onChange}
          placeholder="Иванов Иван Иванович"
        />
      </label>
      <label>
        Телефон
        <input
          name="phone"
          value={form.phone}
          onChange={onChange}
          placeholder="8(900)123-45-67"
        />
      </label>
      <label>
        Email
        <input
          name="email"
          value={form.email}
          onChange={onChange}
          placeholder="ivan@mail.ru"
        />
      </label>

      {error && <p className="error">{error}</p>}

      <button className="btn" type="submit">
        Создать пользователя
      </button>

      <Link href="/login">Уже зарегистрированы? Войти</Link>
    </form>
  );
}
