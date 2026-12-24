import Image from 'next/image';
import Link from 'next/link';
import { FiArrowRight, FiCheckCircle } from 'react-icons/fi';

export function AboutSection() {
    return (
        <section className="mt-20 px-6 md:mt-24 lg:px-16">
            <div className="mx-auto grid max-w-7xl items-center gap-10 md:grid-cols-2 md:gap-16">
                <div className="relative overflow-hidden rounded-2xl">
                    <Image
                        src="/images/about.webp"
                        alt="Свежий выбор"
                        width={800}
                        height={650}
                        className="h-auto w-full object-cover"
                    />
                    <div className="absolute bottom-5 left-5 rounded-xl bg-white px-5 py-4 shadow-lg">
                        <p className="text-2xl font-bold text-primary">100%</p>
                        <p className="text-sm text-muted">свежие и качественные</p>
                    </div>
                </div>
                <div>
                    <p className="text-sm font-semibold uppercase tracking-wider text-primary">
                        О нас
                    </p>
                    <h2 className="mt-3 text-3xl font-semibold text-text md:text-4xl lg:text-5xl">
                        Свежие продукты,
                        <br />
                        <span className="text-primary"> доставленные с заботой</span>
                    </h2>
                    <p className="mt-5 text-sm leading-7 text-muted md:text-base">
                        Наша компания позволяет легко заказывать свежие продукты и товары
                        повседневного спроса с доставкой прямо к вашему порогу. От свежих фруктов и
                        овощей до молочных продуктов, напитков и бакалеи — мы привезём всё
                        необходимое прямо к вашей двери.
                    </p>
                    <div className="mt-6 space-y-3">
                        <div className="flex items-center gap-3">
                            <FiCheckCircle className="shrink-0 text-primary" size={19} />
                            <span className="text-sm font-medium text-text">
                                Свежие и качественные продукты
                            </span>
                        </div>
                        <div className="flex items-center gap-3">
                            <FiCheckCircle className="shrink-0 text-primary" size={19} />
                            <span className="text-sm font-medium text-text">
                                Быстрая и надёжная доставка
                            </span>
                        </div>
                        <div className="flex items-center gap-3">
                            <FiCheckCircle className="shrink-0 text-primary" size={19} />
                            <span className="text-sm font-medium text-text">
                                Простые и удобные покупки
                            </span>
                        </div>
                    </div>
                    <Link
                        href="/products"
                        className="mt-8 inline-flex cursor-pointer items-center gap-2 rounded-full bg-primary px-7 py-3 text-sm font-semibold text-white transition hover:bg-primary-hover"
                    >
                        Начать покупки
                        <FiArrowRight size={17} />
                    </Link>
                </div>
            </div>
        </section>
    );
}
