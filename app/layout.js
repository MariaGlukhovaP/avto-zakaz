import "./globals.css";

export const metadata = {
  title: "АвтоЗаказ",
  description: "Портал для заказа автомобилей",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
