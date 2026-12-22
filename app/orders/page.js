"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState("");
  const [reviewOrder, setReviewOrder] = useState(null);
  const [reviewText, setReviewText] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    async function loadOrders() {
      const res = await fetch("/api/orders");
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

  function openReview(order) {
    setReviewOrder(order);
    setReviewText("");
    setMessage("");
  }

  async function sendReview() {
    if (!reviewText.trim()) {
      setMessage("Введите текст отзыва");
      return;
    }

    const res = await fetch("/api/reviews", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ orderId: reviewOrder._id, text: reviewText }),
    });
    const data = await res.json();

    if (data.error) {
      setMessage(data.error);
      return;
    }

    setReviewOrder(null);
    setReviewText("");
    setMessage("Отзыв отправлен, спасибо!");
  }

  return (
    <div className="form">
      <h1>Мои заявки</h1>

      <Link href="/orders/new">Оставить новую заявку</Link>

      {!loaded && <p>Загрузка...</p>}

      {loaded && orders.length === 0 && <p>Заявок пока нет</p>}

      {orders.map((order) => (
        <div
          key={order._id}
          style={{ border: "1px solid #ccc", borderRadius: 8, padding: 12 }}
        >
          <p>
            <b>{order.carId.name}</b>
          </p>
          <p>Начало аренды: {order.startDate}</p>
          <p>Получение: {order.receiptMethod}</p>
          <p>Оплата: {order.paymentMethod}</p>
          <p>Статус: {order.status}</p>

          {order.status === "Завершено" && (
            <button className="btn" onClick={() => openReview(order)}>
              Оставить отзыв
            </button>
          )}
        </div>
      ))}

      {reviewOrder && (
        <div
          style={{ border: "2px solid #2563eb", borderRadius: 8, padding: 12 }}
        >
          <h2>Отзыв о заявке</h2>
          <textarea
            rows={4}
            placeholder="Расскажите о качестве машины и обслуживания"
            value={reviewText}
            onChange={(e) => setReviewText(e.target.value)}
          />
          {message && <p className="error">{message}</p>}
          <button className="btn" onClick={sendReview}>
            Отправить отзыв
          </button>
        </div>
      )}

      {error && <p className="error">{error}</p>}
    </div>
  );
}
