'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import { FiArrowLeft, FiMinus, FiPlus, FiTrash2 } from 'react-icons/fi';
import { Field, FieldLabel } from '@/components/ui/field';
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { AddressModal } from '../modals/address-modal';

const products = [
    {
        id: 1,
        name: 'Йогурт греческий натуральный',
        slug: 'yogurt-grecheskiy-naturalnyy',
        categoryName: 'Молочные продукты',
        categorySlug: 'dairy-products',
        unit: '5 шт.',
        price: 95,
        oldPrice: 115,
        image: '/images/product-1.png',
        quantity: 2,
    },
    {
        id: 2,
        name: 'Йогурт греческий натуральный',
        slug: 'yogurt-grecheskiy-naturalnyy',
        categoryName: 'Молочные продукты',
        categorySlug: 'dairy-products',
        unit: '5 шт.',
        price: 95,
        oldPrice: 115,
        image: '/images/product-2.png',
        quantity: 1,
    },
];

const paymentMethods = [
    { value: 'online', label: 'Оплата онлайн' },
    { value: 'cash', label: 'Наличными при получении' },
];

export function CheckoutView() {
    const [showAddress, setShowAddress] = useState(false);
    const [showAddressModal, setShowAddressModal] = useState(false);

    const subtotal = products.reduce(
        (total, product) => total + product.price * product.quantity,
        0
    );

    const shippingFee = 0;
    const total = subtotal + shippingFee;
    return (
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-10 px-4 py-8 sm:px-6 md:px-8 lg:flex-row lg:py-12">
            <div className="min-w-0 flex-1">
                <h1 className="mb-6 text-wxl font-medium text-text md:text-3xl">
                    Корзина покупок{' '}
                    <span className="text-sm font-normal text-primary">
                        {products.length} товаров
                    </span>
                </h1>
                <AddressModal
                    isOpen={showAddressModal}
                    onClose={() => setShowAddressModal(false)}
                />
                <div className="hidden grid-cols-[2fr_1fr_1fr] border-b border-border pb-3 text-sm font-medium text-mited sm:grid">
                    <p>Детали товара</p>
                    <p className="text-center">Сумма</p>
                    <p className="text-center">Действие</p>
                </div>
                <div className="divide-y divide-border">
                    {products.map((product) => (
                        <div
                            key={product.id}
                            className="grid gap-4 py-5 sm:grid-cols-[2fr_1fr_1fr] sm:items-center"
                        >
                            <div className="flex gap-3 sm:gap-5">
                                <Link
                                    href={`/products/${product.slug}`}
                                    className="h-24 w-24 shrink-0 overflow-hidden rounded-lg border border-border bg-background sm:h-28 sm:w-28"
                                >
                                    <Image
                                        src={product.image}
                                        alt={product.name}
                                        width={120}
                                        height={120}
                                        className="h-full w-full object-contain p-2"
                                    />
                                </Link>
                                <div className="min-w-0">
                                    <p className="truncate text-base font-medium text-text">
                                        {product.name}
                                    </p>
                                    <p className="mt-1 text-xs text-muted">
                                        {product.categoryName}
                                    </p>
                                    <p className="mt-1 text-sm text-muted">{product.unit}</p>
                                    <div className="mt-2 flex items-center gap-2">
                                        <span className="font-medium text-primary">
                                            {product.price} ₽
                                        </span>
                                        <span className="font-xs text-muted line-through">
                                            {product.oldPrice} ₽
                                        </span>
                                    </div>
                                    <div className="mt-3 flex w-fit items-center overflow-hidden rounded-md border border-border">
                                        <button
                                            type="button"
                                            className="flex h-7 w-7 cursor-pointer items-center justify-center text-muted hover:bg-background hover:text-primary"
                                        >
                                            <FiMinus size={13} />
                                        </button>
                                        <span className="flex h-7 w-8 items-center justify-center border-x border-border text-xs font-medium text-text">
                                            1
                                        </span>
                                        <button
                                            type="button"
                                            className="flex h-7 w-7 cursor-pointer items-center justify-center text-muted hover:bg-background hover:text-primary"
                                        >
                                            <FiPlus size={13} />
                                        </button>
                                    </div>
                                </div>
                            </div>
                            <p className="text-left font-medium text-text sm:text-center">
                                <span className="mr-2 text-sm text-muted sm:hidden">Сумма:</span>
                                {product.price * product.quantity} ₽
                            </p>
                            <button
                                type="button"
                                className="flex w-fit cursor-pointer items-center gap-2 text-sm text-error transition hover:opacity-70 sm:mx-auto"
                            >
                                <FiTrash2 size={17} />
                                <span className="sm:hidden">Удалить</span>
                            </button>
                        </div>
                    ))}
                </div>
                <Link
                    href="/products"
                    className="group mt-6 inline-flex items-center gap-2 text-sm font-medium text-primary transition hover:text-primary-hover"
                >
                    <FiArrowLeft
                        size={17}
                        className="transition-transform group-hover:-translate-x-1"
                    />
                    Продолжить покупки
                </Link>
            </div>
            <div className="h-fit w-full rounded-lg border border-border bg-background p-5 lg:max-w-90">
                <h2 className="text-xl font-medium text-text">Итог заказа</h2>
                <hr className="my-5 border-border" />
                <div>
                    <p className="text-sm font-medium uppercase text-text">Адрес доставки</p>
                    <div className="relative mt-2 flex items-start justify-between gap-3">
                        <p className="text-sm text-muted">Адрес не найден</p>
                        <button
                            type="button"
                            onClick={() => setShowAddress((prev) => !prev)}
                            className="cursor-pointer text-sm font-medium text-primary hover:underline"
                        >
                            Изменить
                        </button>
                        {showAddress && (
                            <div className="absolute right-0 top-8 z-20 w-full overflow-hidden rounded-lg border border-border bg-white shadow-lg">
                                <button
                                    type="button"
                                    onClick={() => setShowAddress(false)}
                                    className="block w-full cursor-pointer p-3 text-left text-sm text-muted transition hover:bg-background"
                                >
                                    ул. Ленина д. 5, Москва
                                </button>
                                <button
                                    className="block w-full cursor-pointer border-t border-border p-3 text-center text-sm font-medium text-primary transition"
                                    onClick={() => setShowAddressModal(true)}
                                >
                                    Добавить новый адрес
                                </button>
                            </div>
                        )}
                    </div>
                </div>
                <div className="mt-6">
                    <Field orientation="horizontal" className="w-full flex flex-col">
                        <FieldLabel htmlFor="select-payment-method" className="w-full">
                            <p className="text-sm font-medium uppercase text-text">Способ оплаты</p>
                        </FieldLabel>

                        <Select defaultValue="online" items={paymentMethods}>
                            <SelectTrigger className="w-full" id="select-payment-method">
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent align="start">
                                <SelectGroup>
                                    {paymentMethods.map((paymentMethod) => (
                                        <SelectItem value={paymentMethod.value}>
                                            {paymentMethod.label}
                                        </SelectItem>
                                    ))}
                                </SelectGroup>
                            </SelectContent>
                        </Select>
                    </Field>
                </div>
                <hr className="my-5 border-border" />
                <div className="space-y-3 text-sm text-muted">
                    <p className="flex justify-between">
                        <span>Сумма</span>
                        <span>{subtotal} ₽</span>
                    </p>
                    <p className="flex justify-between">
                        <span>Стоимость доставки</span>
                        <span>{shippingFee} ₽</span>
                    </p>
                </div>
                <button
                    type="button"
                    className="mt-6 w-full cursor-pointer rounded-lg bg-primary py-3.5 font-medium text-white transition hover:bg-primary-hover"
                >
                    Оформить заказ
                </button>
            </div>
        </div>
    );
}
