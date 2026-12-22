"use client";

import { useState, useEffect } from "react";

export default function AdminPage() {
  const [orders, setOrders] = useState([]);
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadOrders() {
      const res = await fetch("/api/admin");
      const data = await res.json();
      if (data.error) {
        setError(data.error);
      } else {
        setOrders(data.orders);
      }
      setLoaded(true);
    }
    loadOrders();
  }, []);

  async function setStatus(orderId, status) {
    const res = await fetch("/api/admin", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ orderId, status }),
    });
    const data = await res.json();

    if (data.error) {
      setError(data.error);
      return;
    }

    // обновляем статус заявки на экране без перезагрузки страницы
    setOrders(
      orders.map((order) =>
        order._id === orderId ? { ...order, status } : order,
      ),
    );
  }

  return (
    <div className="form">
      <h1>Панель администратора</h1>

      {!loaded && <p>Загрузка...</p>}

      {error && <p className="error">{error}</p>}

      {loaded && !error && orders.length === 0 && <p>Заявок пока нет</p>}

      {orders.map((order) => (
        <div
          key={order._id}
          style={{ border: "1px solid #ccc", borderRadius: 8, padding: 12 }}
        >
          <p>
            <b>{order.carId.name}</b> ({order.carId.class},{" "}
            {order.carId.bodyType})
          </p>
          <p>
            Клиент: {order.userId.fio} ({order.userId.login})
          </p>
          <p>Начало аренды: {order.startDate}</p>
          <p>Получение: {order.receiptMethod}</p>
          <p>Оплата: {order.paymentMethod}</p>
          <p>
            Статус: <b>{order.status}</b>
          </p>

          <div style={{ display: "flex", gap: 8 }}>
            {order.status === "Новая" && (
              <button
                className="btn"
                onClick={() => setStatus(order._id, "Машина назначена")}
              >
                Машина назначена
              </button>
            )}
            {(order.status === "Новая" ||
              order.status === "Машина назначена") && (
              <button
                className="btn"
                onClick={() => setStatus(order._id, "Завершено")}
              >
                Завершено
              </button>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
