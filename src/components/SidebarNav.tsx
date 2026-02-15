"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";

export default function SidebarNav() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // Определяем, мобильное ли устройство
  useEffect(() => {
    const checkScreenSize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    // Проверяем при загрузке
    checkScreenSize();

    // Добавляем обработчик resize
    window.addEventListener("resize", checkScreenSize);

    // Очистка
    return () => window.removeEventListener("resize", checkScreenSize);
  }, []);

  const navItems = [
    { name: "Главная", href: "/" },
    { name: "Товары", href: "/products" },
    { name: "Категории", href: "/categories" },
    { name: "Корзина", href: "/cart" },
    { name: "Заказы", href: "/orders" },
    { name: "Профиль", href: "/profile" },
  ];

  return (
    <>
      {/* Бургер‑меню для мобильных — исправлен медиа‑запрос */}
      <button
        onClick={() => setIsMobileMenuOpen(true)}
        className="fixed top-4 left-4 z-50 md:hidden p-2 rounded-lg bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700"
      >
        <svg
          className="w-6 h-6 text-zinc-900 dark:text-zinc-50"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M4 6h16M4 12h16M4 18h16"
          />
        </svg>
      </button>

      {/* Боковая панель — улучшенные стили */}
      <nav
        className={`
          fixed left-0 top-0 h-screen w-48 bg-zinc-100 dark:bg-zinc-900 border-r border-zinc-200 dark:border-zinc-800 z-50
          transform transition-transform duration-300 ease-in-out
          ${isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"}
          ${!isMobile && "translate-x-0"}
        `}
      >
        <div className="flex h-full flex-col">
          {/* Шапка */}
          <div className="flex h-14 items-center justify-between px-4 border-b border-zinc-200 dark:border-zinc-800">
            <Link
              href="/"
              className="font-bold text-lg text-zinc-900 dark:text-zinc-50"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              EroticShop
            </Link>
            {isMobile && (
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="p-2 rounded-lg hover:bg-zinc-200 dark:hover:bg-zinc-800"
              >
                <svg
                  className="w-5 h-5 text-zinc-900 dark:text-zinc-50"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            )}
          </div>

          {/* Меню */}
          <ul className="flex-1 space-y-1 px-2 py-3">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`flex items-center space-x-2 px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                    pathname === item.href
                      ? "bg-zinc-200 text-zinc-900 dark:bg-zinc-700 dark:text-zinc-50"
                      : "text-zinc-600 hover:bg-zinc-200 dark:text-zinc-400 dark:hover:bg-zinc-800"
                  }`}
                  onClick={() => isMobile && setIsMobileMenuOpen(false)}
                >
                  <span className="truncate">{item.name}</span>
                </Link>
              </li>
            ))}
          </ul>

          {/* Футер */}
          <div className="px-4 py-3 border-t border-zinc-200 dark:border-zinc-800">
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              © 2024 EroticShop. Все права защищены.
            </p>
          </div>
        </div>
      </nav>

      {/* Затемнение фона — улучшенный z-index */}
      {isMobileMenuOpen && isMobile && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
    </>
  );
}
