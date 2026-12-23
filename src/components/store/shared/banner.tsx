import Image from 'next/image';
import Link from 'next/link';

export function Banner() {
    return (
        <section className="relative flex overflow-hidden rounded-lg mt-4 md:mt-8">
            {/* Изображение для комп версии */}
            <Image
                src="/images/main-banner-bg.webp"
                alt="Изображение для баннера"
                width={2000}
                height={700}
                sizes="100vw"
                className="absolute inset-0 hidden h-full w-full object-cover md:block"
            />
            {/* Изображение для мобильной версии */}
            <Image
                src="/images/main-banner-bg-sm.webp"
                alt="Изображение для баннера"
                width={1000}
                height={1200}
                sizes="100vw"
                className="absolute inset-0 md:hidden h-full w-full object-cover block"
            />

            <div className="relative flex flex-col items-center md:items-start justify-end md:justify-center w-full px-5 sm:px-8 md:px-14 lg:px-20 pb-20 md:pb-0 min-h-175 md:min-h-100">
                <h1 className="max-w-80 font-bold leading-tight text-text sm:max-w-md text-3xl md:max-w-3xl md:text-4xl lg:text-5xl text-center md:text-left">
                    Свежие продукты
                    <br />
                    Прямо к Вашей двери!
                </h1>
                <Link
                    href="/products"
                    className="mt-4 cursor-pointer rounded-md bg-primary font-semibold text-white transition hover:bg-primary-hover sm:mt-6 px-7 py-3 text-sm"
                >
                    Перейти к товарам
                </Link>
            </div>
        </section>
    );
}
