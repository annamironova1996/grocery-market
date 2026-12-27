import { navigationLinksShop } from '@/constants/navigation-links';
import Link from 'next/link';
import {
    FiArrowRight,
    FiClock,
    FiMail,
    FiMapPin,
    FiPhone,
    FiShield,
    FiTruck,
} from 'react-icons/fi';

export function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="mt-20 border-t border-border bg-background">
            <div className="mx-auto max-w-7xl px-6 py-12 md:px-10 lg:px-16">
                <div className="mb-14 flex flex-col items-start justify-between gap-6 rounded-2xl border border-border bg-primary/5 p-6 sm:p-8 md:flex-row md:items-center">
                    <div className="space-y-1.5">
                        <h2 className="text-xl font-bold text-text sm:text-2xl">
                            Свежие продукты — уже через час
                        </h2>
                        <p className="text-sm text-text/70">
                            Соберём заказ из лучших продуктов и бережно доставим прямо к вашей
                            двери.
                        </p>
                    </div>
                    <Link
                        href="/products"
                        className="group inline-flex shrink-0 items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-white transition-all hover:opacity-90"
                    >
                        Перейти в каталог
                        <FiArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                </div>

                <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
                    <div className="space-y-4">
                        <Link href="/" className="inline-flex items-center gap-2">
                            <span className="text-2xl font-bold tracking-tight text-text">
                                Свежий<span className="text-primary">выбор</span>
                            </span>
                        </Link>
                        <p className="max-w-xs text-sm leading-relaxed text-text/70">
                            Фермерские овощи, фрукты, молочные продукты и бакалея на каждый день —
                            просто, надёжно и удобно.
                        </p>
                        <div className="flex flex-wrap gap-2 pt-1">
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1 text-xs text-text/70">
                                <FiTruck className="h-3.5 w-3.5 text-primary" />
                                Быстрая доставка
                            </span>
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1 text-xs text-text/70">
                                <FiShield className="h-3.5 w-3.5 text-primary" />
                                Контроль свежести
                            </span>
                        </div>
                    </div>

                    <div>
                        <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-text">
                            Навигация
                        </h3>
                        <ul className="space-y-3 text-sm text-text/70">
                            {navigationLinksShop.map((navigation) => (
                                <li key={navigation.href}>
                                    <Link
                                        href={navigation.href}
                                        className="group inline-flex items-center gap-2 transition-colors hover:text-primary"
                                    >
                                        <span className="h-1 w-1 rounded-full bg-primary/40 transition-all group-hover:w-2.5 group-hover:bg-primary" />
                                        {navigation.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-text">
                            Контакты
                        </h3>
                        <ul className="space-y-3 text-sm text-text/70">
                            <li>
                                <a
                                    href="tel:+79991234567"
                                    className="inline-flex items-center gap-2.5 transition-colors hover:text-primary"
                                >
                                    <FiPhone className="h-4 w-4 shrink-0 text-primary" />
                                    +7 (999) 123-45-67
                                </a>
                            </li>
                            <li>
                                <a
                                    href="mailto:hello@svezhiyvybor.ru"
                                    className="inline-flex items-center gap-2.5 transition-colors hover:text-primary"
                                >
                                    <FiMail className="h-4 w-4 shrink-0 text-primary" />
                                    hello@svezhiyvybor.ru
                                </a>
                            </li>
                            <li className="inline-flex items-center gap-2.5">
                                <FiClock className="h-4 w-4 shrink-0 text-primary" />
                                Ежедневно с 08:00 до 22:00
                            </li>
                            <li className="inline-flex items-center gap-2.5">
                                <FiMapPin className="h-4 w-4 shrink-0 text-primary" />
                                Москва, ул. Примерная, 12
                            </li>
                        </ul>
                    </div>

                    <div className="space-y-4">
                        <h3 className="text-sm font-semibold uppercase tracking-wider text-text">
                            Скидки и новинки
                        </h3>
                        <p className="text-sm text-text/70">
                            Подпишитесь, чтобы первыми узнавать об акциях и свежих поступлениях.
                        </p>
                        <form className="flex flex-col gap-2.5">
                            <input
                                type="email"
                                placeholder="Ваш email"
                                className="w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm text-text outline-none transition-colors placeholder:text-text/40 focus:border-primary"
                            />
                            <button
                                type="submit"
                                className="w-full rounded-xl border border-primary/20 bg-primary/10 px-4 py-2.5 text-sm font-medium text-primary transition-colors hover:bg-primary hover:text-white"
                            >
                                Подписаться
                            </button>
                        </form>
                    </div>
                </div>

                <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-border pt-6 text-xs text-text/60 sm:flex-row">
                    <p>© {currentYear} Свежийвыбор. Все права защищены.</p>
                    <p>Свежие продукты с заботой до вашей двери</p>
                </div>
            </div>
        </footer>
    );
}
