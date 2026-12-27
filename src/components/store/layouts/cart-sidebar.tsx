import { FiMinus, FiPlus, FiTrash2, FiX } from 'react-icons/fi';
import Image from 'next/image';
import Link from 'next/link';

const cartItems = [
    {
        id: 1,
        name: 'Молоко пастеризованное 3.2%',
        image: '/images/product-1.png',
        price: 95,
        quantity: 2,
        unit: '1 л',
    },
    {
        id: 2,
        name: 'Молоко пастеризованное 3.2%',
        image: '/images/product-1.png',
        price: 95,
        quantity: 2,
        unit: '1 л',
    },
    {
        id: 3,
        name: 'Молоко пастеризованное 3.2%',
        image: '/images/product-1.png',
        price: 95,
        quantity: 2,
        unit: '1 л',
    },
    {
        id: 4,
        name: 'Молоко пастеризованное 3.2%',
        image: '/images/product-1.png',
        price: 95,
        quantity: 2,
        unit: '1 л',
    },
];

type CartSidebarProps = {
    open: boolean;
    onClose: () => void;
};

export function CartSidebar({ open, onClose }: CartSidebarProps) {
    return (
        <>
            <div
                onClick={onClose}
                className={`fixed inset-0 z-50 bg-black/40 transition-opacity duration-300 ${
                    open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
                }`}
            />
            <aside
                className={`fixed right-0 top-0 z-60 flex h-dvh w-full max-w-105 flex-col bg-white shadow-2xl transition-transform duration-300 ease-in-out ${
                    open ? 'translate-x-0' : 'translate-x-full'
                }`}
            >
                <div className="flex items-center justify-between border-b border-border px-5 py-5">
                    <div>
                        <h2 className="text-lg font-semibold text-text">Ваша корзина</h2>
                        <p className="mt-0.5 text-xs text-muted">
                            {cartItems.length} товаров в вашей корзине
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-background text-muted transition hover:bg-border hover:text-text"
                    >
                        <FiX size={19} />
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto px-5 py-5">
                    <div className="space-y-5">
                        {cartItems.map((item) => (
                            <div key={item.id} className="flex gap-3 border-b border-border pb-5">
                                <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-background">
                                    <Image
                                        src={item.image}
                                        alt={item.name}
                                        width={80}
                                        height={80}
                                        className="h-full w-full object-contain"
                                    />
                                </div>

                                <div className="min-w-0 flex-1">
                                    <div className="flex items-start justify-between gap-2">
                                        <div>
                                            <h3 className="line-clamp-2 text-sm font-medium text-text">
                                                {item.name}
                                            </h3>
                                            <p className="mt-1 text-xs text-muted">{item.unit}</p>
                                        </div>
                                        <button
                                            type="button"
                                            className="shrink-0 cursor-pointer text-muted transition hover:text-error"
                                        >
                                            <FiTrash2 size={16} />
                                        </button>
                                    </div>

                                    <div className="mt-3 flex items-center justify-between">
                                        <div className="flex items-center overflow-hidden rounded-md border border-border">
                                            <button
                                                type="button"
                                                className="flex h-7 w-7 cursor-pointer items-center justify-center text-muted transition hover:bg-background hover:text-primary"
                                            >
                                                <FiMinus size={12} />
                                            </button>
                                            <span className="flex h-7 w-8 items-center justify-center border-x border-border text-xs font-medium text-text">
                                                {item.quantity}
                                            </span>
                                            <button
                                                type="button"
                                                className="flex h-7 w-7 cursor-pointer items-center justify-center text-muted transition hover:bg-background hover:text-primary"
                                            >
                                                <FiPlus size={12} />
                                            </button>
                                        </div>
                                        <p className="text-sm font-semibold text-text">
                                            {item.price * item.quantity} ₽
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="border-t border-border bg-white px-5 py-5">
                    <div className="mb-4 flex items-center justify-between">
                        <span className="text-sm text-muted">Сумма</span>
                        <span className="text-lg font-semibold text-text">100 ₽</span>
                    </div>
                    <p className="mb-4 text-xs leading-5 text-muted">
                        Стоимость доставки будет рассчитана при оформлении заказа.
                    </p>
                    <div className="grid grid-cols-2 gap-3">
                        <button
                            type="button"
                            onClick={onClose}
                            className="cursor-pointer rounded-lg border border-primary py-3 text-sm font-medium text-primary transition hover:bg-primary hover:text-white"
                        >
                            Отмена
                        </button>
                        <Link
                            href="/checkout"
                            className="flex cursor-pointer items-center justify-center rounded-lg bg-primary py-3 text-sm font-medium text-white transition hover:bg-primary-hover"
                            onClick={onClose}
                        >
                            Оформить заказ
                        </Link>
                    </div>
                </div>
            </aside>
        </>
    );
}

