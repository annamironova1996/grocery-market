import Image from 'next/image';
import Link from 'next/link';
import { FiPlus, FiTrash2 } from 'react-icons/fi';

const products = [
    {
        id: 1,
        name: 'Свежие красные яблоки',
        categoryName: 'Свежие фрукты',
        price: 180,
        stock: 45,
        image: '/images/product-2.png',
    },
    {
        id: 2,
        name: 'Свежие помидоры',
        categoryName: 'Овощи',
        price: 220,
        stock: 32,
        image: '/images/product-17.png',
    },
    {
        id: 3,
        name: 'Цельнозерновой хлеб',
        categoryName: 'Выпечка',
        price: 95,
        stock: 8,
        image: '/images/product-14.png',
    },
    {
        id: 4,
        name: 'Хрустящие кукурузные хлопья',
        categoryName: 'Хлопья и каши',
        price: 260,
        stock: 25,
        image: '/images/product-19.png',
    },
    {
        id: 5,
        name: 'Апельсиновый сок',
        categoryName: 'Напитки',
        price: 190,
        stock: 0,
        image: '/images/product-16.png',
    },
    {
        id: 6,
        name: 'Лапша быстрого приготовления с курицей',
        categoryName: 'Продукты быстрого приготовления',
        price: 75,
        stock: 56,
        image: '/images/product-21.png',
    },
    {
        id: 7,
        name: 'Сыр Чеддер',
        categoryName: 'Молочные продукты',
        price: 420,
        stock: 12,
        image: '/images/product-15.png',
    },
];

export default function ProductsPage() {
    return (
        <div className="min-h-screen bg-background p-4 sm:p-6 lg:p-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-2xl font-semibold text-text sm:text-3xl">Товары</h1>

                    <p className="mt-1 text-sm text-muted">
                        Управляйте вашими продуктами и их остатками.
                    </p>
                </div>

                <Link
                    href="/admin/products/new"
                    className="flex w-fit items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-white transition hover:bg-primary-hover"
                >
                    <FiPlus size={18} />
                    Добавить товар
                </Link>
            </div>

            <div className="mt-7 overflow-hidden rounded-xl border border-border bg-card">
                <div className="flex items-center justify-between border-b border-border px-5 py-4">
                    <h2 className="font-semibold text-text">
                        Все товары
                        <span className="ml-2 text-sm font-normal text-muted">
                            ({products.length})
                        </span>
                    </h2>
                </div>

                <div className="hidden overflow-x-auto md:block">
                    <table className="w-full text-sm">
                        <thead>
                            <tr className="border-b border-border bg-background text-left text-muted">
                                <th className="px-5 py-3 font-medium">Название</th>
                                <th className="px-5 py-3 font-medium">Категория</th>
                                <th className="px-5 py-3 font-medium">Цена</th>
                                <th className="px-5 py-3 font-medium">Остаток на складе</th>
                                <th className="px-5 py-3 text-right font-medium">Действие</th>
                            </tr>
                        </thead>

                        <tbody>
                            {products.map((product) => (
                                <tr
                                    key={product.id}
                                    className="border-b border-border last:border-0 hover:bg-background/60"
                                >
                                    <td className="px-5 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-background">
                                                <Image
                                                    src={product.image}
                                                    alt={product.name}
                                                    fill
                                                    className="object-contain"
                                                />
                                            </div>

                                            <span className="font-medium text-text">
                                                {product.name}
                                            </span>
                                        </div>
                                    </td>

                                    <td className="px-5 py-4 text-muted">{product.categoryName}</td>

                                    <td className="px-5 py-4 font-medium text-text">
                                        {product.price} ₽
                                    </td>

                                    <td className="px-5 py-4">
                                        <span
                                            className={
                                                product.stock === 0
                                                    ? 'font-medium text-error'
                                                    : product.stock <= 10
                                                    ? 'font-medium text-accent'
                                                    : 'font-medium text-success'
                                            }
                                        >
                                            {product.stock}
                                        </span>
                                    </td>

                                    <td className="px-5 py-4">
                                        <div className="flex justify-end gap-2">
                                            <button
                                                type="button"
                                                className="flex h-9 w-9 items-center justify-center rounded-lg border border-border text-muted transition hover:border-error hover:text-error"
                                            >
                                                <FiTrash2 size={16} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className="divide-y divide-border md:hidden">
                    {products.map((product) => (
                        <div key={product.id} className="p-4">
                            <div className="flex items-center gap-3">
                                <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-background">
                                    <Image
                                        src={product.image}
                                        alt={product.name}
                                        fill
                                        className="object-contain"
                                    />
                                </div>

                                <div className="min-w-0 flex-1">
                                    <h3 className="truncate font-medium text-text">
                                        {product.name}
                                    </h3>

                                    <p className="mt-1 text-sm text-muted">
                                        {product.categoryName}
                                    </p>

                                    <div className="mt-1 flex items-center gap-3 text-sm">
                                        <span className="font-medium text-primary">
                                            {product.price} ₽
                                        </span>

                                        <span
                                            className={
                                                product.stock === 0
                                                    ? 'text-error'
                                                    : product.stock <= 10
                                                    ? 'text-accent'
                                                    : 'text-success'
                                            }
                                        >
                                            Остаток на складе: {product.stock}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-3">
                                <button
                                    type="button"
                                    className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-border py-2 px-3 text-sm text-muted transition hover:border-error hover:text-error"
                                >
                                    <FiTrash2 size={15} />
                                    Удалить
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
