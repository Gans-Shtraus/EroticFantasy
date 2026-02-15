import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen py-8 px-8">
      <main className="max-w-4xl mx-auto">
        <Image
          className="dark:invert"
          src="/next.svg"
          alt="Next.js logo"
          width={100}
          height={20}
          priority
        />
        <div className="mt-12 flex flex-col items-start gap-6">
          <h1 className="text-4xl font-bold leading-tight text-black dark:text-zinc-50">
            Добро пожаловать в EroticShop
          </h1>
          <p className="max-w-2xl text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            Здесь вы найдёте широкий ассортимент товаров для взрослых с
            гарантией анонимности и быстрой доставкой.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              className="flex h-12 items-center justify-center gap-2 rounded-full bg-zinc-900 px-6 text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200"
              href="/products"
            >
              Перейти к товарам
            </a>
            <a
              className="flex h-12 items-center justify-center rounded-full border border-solid border-zinc-300 px-6 transition-colors hover:border-transparent hover:bg-zinc-200 dark:border-zinc-700 dark:hover:bg-zinc-800"
              href="/cart"
            >
              Моя корзина
            </a>
          </div>
        </div>
      </main>
    </div>
  );
}
