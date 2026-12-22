"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function LoginPage() {
  const router = useRouter();
  const [form, setForm] = useState({ login: "", password: "" });
  const [error, setError] = useState("");

  function onChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function onSubmit(e) {
    e.preventDefault();
    setError("");

    if (!form.login || !form.password) {
      setError("Введите логин и пароль");
      return;
    }

    const res = await fetch("/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const data = await res.json();

    if (data.error) {
      setError(data.error);
      return;
    }

    // админа отправляем в панель, обычного пользователя — на главную
    if (data.role === "admin") {
      router.push("/admin");
    } else {
      router.push("/");
    }
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      <h1>Авторизация</h1>

      <label>
        Логин
        <input name="login" value={form.login} onChange={onChange} />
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

      {error && <p className="error">{error}</p>}

      <button className="btn" type="submit">
        Войти
      </button>

      <Link href="/register">Ещё не зарегистрированы? Регистрация</Link>
    </form>
  );
}
