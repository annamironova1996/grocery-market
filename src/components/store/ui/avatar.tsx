import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { FiLogOut, FiPackage } from 'react-icons/fi';

type AvatarProps = {
    mobile?: boolean;
};

export function Avatar({ mobile = false }: AvatarProps) {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <div className={`relative ${mobile && 'w-full pt-1 border-t border-border'}`}>
            {!mobile && (
                <button
                    type="button"
                    className="relative h-10 w-10 cursor-pointer overflow-hidden rounded-full border-2 border-border transition hover:border-primary"
                    onClick={() => setIsOpen((prev) => !prev)}
                >
                    <Image src="/images/avatar.png" alt="Изображение пользователя" fill />
                </button>
            )}

            {(mobile || isOpen) && (
                <div
                    className={`z-50 overflow-hidden  ${
                        mobile
                            ? 'relative w-full '
                            : 'absolute right-0 top-12 w-48 border border-border bg-card p-2 rounded-xl shadow-lg bg-background'
                    }`}
                >
                    <Link
                        href="/orders"
                        className={`flex w-full cursor-pointer items-center gap-3 rounded-lg py-2.5 text-sm text-text transition hover:text-primary ${
                            !mobile && 'px-3 font-medium'
                        }`}
                    >
                        <FiPackage size={18} />
                        Мои заказы
                    </Link>
                    <button
                        type="button"
                        className={`flex w-full cursor-pointer items-center gap-3 rounded-lg py-2.5 text-sm text-text transition hover:bg-background hover:text-primary ${
                            !mobile && 'px-3 font-medium'
                        }`}
                    >
                        <FiLogOut size={18} />
                        Выйти
                    </button>
                </div>
            )}
        </div>
    );
}
