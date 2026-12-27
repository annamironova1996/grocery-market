'use client';

import { navigationLinksShop } from '@/constants/navigation-links';
import Link from 'next/link';
import { FaSearch } from 'react-icons/fa';
import { FiPackage } from 'react-icons/fi';
import { IoCartOutline } from 'react-icons/io5';
import { Avatar } from '../ui/avatar';
import { useState } from 'react';
import { CartSidebar } from './cart-sidebar';
import { GroceryAssistant } from './grocery-assistant';
import { LuSparkles } from 'react-icons/lu';
import { useAuthModal } from '@/store/auth-modal-store';

export function Header() {
    const [isOpenMenu, setIsOpenMenu] = useState(false);
    const [isOpenSidebar, setIsOpenSidebar] = useState(false);
    const [isOpenAssistant, setIsOpenAssistant] = useState(false);
    const { openLogin } = useAuthModal();
    return (
        <>
            <header className="relative z-40 flex item-center justify-between border-b border-border bg-white px-6 py-4 transition-all md:px-16 lg:px-14 xl:px-32">
                <Link href="/" className="flex items-center gap-2">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-white">
                        <FiPackage />
                    </span>
                    <span className="text-xl font-bold text-text">
                        Свежий<span className="text-primary">выбор</span>
                    </span>
                </Link>
                <div className="hidden sm:flex items-center gap-4 md:gap-8">
                    <nav>
                        <ul className="flex items-center gap-6 md:gap-8">
                            {navigationLinksShop.map((navigation) => (
                                <li key={navigation.href}>
                                    <Link
                                        href={navigation.href}
                                        className="transition hover:text-primary"
                                    >
                                        {navigation.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>
                    <div className="group hidden items-center gap-2 rounded-full border border-border px-3 lg:flex transition-all duration-300 focus-within:border-primary">
                        <input
                            type="text"
                            placeholder="Поиск товара"
                            className="w-full bg-transparent py-1.5 text-sm outline-none placeholder:text-muted"
                        />
                        <FaSearch
                            className="text-muted transition-colors duration-300 group-focus-within:text-primary"
                            size={14}
                        />
                    </div>
                    <button
                        type="button"
                        className="relative cursor-pointer"
                        onClick={() => setIsOpenSidebar(true)}
                    >
                        <IoCartOutline
                            className="text-muted transition hover-text-primary"
                            size={24}
                        />
                        <span className="absolute -right-2 -top-1 flex h-4.5 w-4.5 items-center justify-center rounded-full bg-primary text-[10px] text-white">
                            2
                        </span>
                    </button>
                    <div className="flex items-center gap-2">
                        <button
                            type="button"
                            className="cursor-pointer rounded-full bg-primary px-6 py-2 text-sm text-white transition hover:bg-primary-hover"
                            onClick={openLogin}
                        >
                            Войти
                        </button>
                        <Avatar />
                    </div>
                </div>
                <button
                    type="button"
                    className="sm:hidden"
                    onClick={() => setIsOpenMenu((prev) => !prev)}
                >
                    <span className="flex flex-col gap-1.5">
                        <span className="h-0.5 w-5 rounded-full bg-muted" />
                        <span className="ml-2 h-0.5 w-4 rounded-full bg-muted" />
                        <span className="ml-1 h-0.5 w-4.5 rounded-full bg-muted" />
                    </span>
                </button>
                <div
                    className={`absolute left-0 top-full z-50 w-full flex-col items-start gap-4 border-b border-border bg-white px-5 py-5 text-sm shadow-md sm:hidden ${
                        isOpenMenu ? 'flex' : 'hidden'
                    }`}
                >
                    <nav>
                        <ul className="flex flex-col gap-4">
                            {navigationLinksShop.map((navigation) => (
                                <li key={navigation.href}>
                                    <Link
                                        href={navigation.href}
                                        className="transition hover:text-primary"
                                    >
                                        {navigation.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>
                    <div className="flex w-full items-center gap-2 rounded-full border border-border px-3">
                        <input
                            type="text"
                            placeholder="Поиск товаров"
                            className="w-full bg-transparent py-2 text-sm outline-none placeholder:text-muted"
                        />
                        <FaSearch className="text-muted" size={14} />
                    </div>
                    <button
                        onClick={() => {
                            setIsOpenMenu(false);
                            setIsOpenSidebar(true);
                        }}
                        className="flex w-full cursor-pointer items-center gap-3 text-left transition hover:text-primary"
                    >
                        <span className="relative">
                            <IoCartOutline size={22} />
                            <span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[9px] text-white">
                                3
                            </span>
                        </span>
                        <span>Корзина</span>
                    </button>
                    <div className="flex items-center gap-2 w-full">
                        <button
                            className="cursor-pointer rounded-full w-full bg-primary px-6 py-2 text-sm text-white transition hover:bg-primary-hover"
                            onClick={openLogin}
                            type="button"
                        >
                            Войти
                        </button>
                        <Avatar mobile />
                    </div>
                </div>
                <CartSidebar open={isOpenSidebar} onClose={() => setIsOpenSidebar(false)} />
                <GroceryAssistant
                    open={isOpenAssistant}
                    onClose={() => setIsOpenAssistant(false)}
                />
            </header>
            <button
                className="fixed bottom-6 right-6 z-40 flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-medium text-white shadow-lg transition hover:bg-primary-hover"
                type="button"
                onClick={() => setIsOpenAssistant(true)}
            >
                <LuSparkles size={18} />
                <span>Сросить AI</span>
            </button>
        </>
    );
}
