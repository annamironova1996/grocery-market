'use client';

import { useState } from 'react';
import Image from 'next/image';
import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbPage,
    BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';

const product = {
    name: 'Молоко пастеризованное 3.2%',
    categoryName: 'Молочные продукты',
    categorySlug: 'dairy-products',
    price: 95,
    oldPrice: 115,
    images: ['/images/gallery-1.png', '/images/gallery-2.png', '/images/gallery-3.png'],
    description:
        'Свежие и тщательно отобранные продукты лучшего качества, обладают насыщенным натуральным вкусом и идеально подходят для повседневных блюд, бережно упакованы для сохранения свежести',
};

export function ProductView() {
    const [thumbnail, setThumbnail] = useState(product.images[0]);

    return (
        <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 md:px-8 md:py-10">
            <Breadcrumb>
                <BreadcrumbList>
                    <BreadcrumbItem>
                        <BreadcrumbLink href="/">Главная</BreadcrumbLink>
                    </BreadcrumbItem>
                    <BreadcrumbSeparator />
                    <BreadcrumbItem>
                        <BreadcrumbLink href="/products">Продукты</BreadcrumbLink>
                    </BreadcrumbItem>
                    <BreadcrumbSeparator />
                    <BreadcrumbItem>
                        <BreadcrumbLink href={`/${product.categorySlug}`}>
                            {product.categoryName}
                        </BreadcrumbLink>
                    </BreadcrumbItem>
                    <BreadcrumbSeparator />
                    <BreadcrumbItem>
                        <BreadcrumbPage>{product.name}</BreadcrumbPage>
                    </BreadcrumbItem>
                </BreadcrumbList>
            </Breadcrumb>

            <div className="flex flex-col gap-8 lg:flex-row md:gap-12 lg:gap-16 mt-4 sm:mt-6">
                <div className="w-full lg:w-1/2">
                    <div className="flex flex-col-reverse gap-3 sm:flex-row">
                        <div className="flex gap-3 overflow-x-auto sm:w-20 sm:flex-col sm:overflow-visible">
                            {product.images.map((image, i) => (
                                <button
                                    type="button"
                                    key={i}
                                    className={`h-20 w-20 shrink-0 cursor-pointer overflow-hidden rounded-lg border bg-white transition ${
                                        thumbnail === image
                                            ? 'border-primary'
                                            : 'border-border hover:border-primary'
                                    }`}
                                    onClick={() => setThumbnail(image)}
                                >
                                    <Image
                                        src={image}
                                        alt={`Миниатюра ${i + 1}`}
                                        width={100}
                                        height={100}
                                        className="h-full w-full object-contain"
                                    />
                                </button>
                            ))}
                        </div>
                        <div className="h-72 w-full overflow-hidden rounded-lg border border-border bg-background sm:h-96 md:h-105">
                            <Image
                                src={thumbnail}
                                alt={product.name}
                                width={600}
                                height={600}
                                className="h-full w-full object-contain p-4 sm:p-6"
                            />
                        </div>
                    </div>
                </div>
                <div className="w-full lg:w-1/2">
                    <h2 className="text-2xl font-medium text-text sm:text-3xl lg:text-4xl">
                        {product.name}
                    </h2>
                    <p className="mt-2 text-sm text-muted">{product.categoryName}</p>
                    <div className="mt-5">
                        <p className="text-sm text-muted line-through sm:text-base"></p>
                        <p className="mt-1 text-2xl font-medium text-primary sm:text-3xl">
                            {product.price} ₽
                        </p>
                        <div className="mt-6">
                            <p className="text-base font-medium text-text mb-2">
                                Подробнее о продукте
                            </p>
                            <p className="text-muted">{product.description}</p>
                        </div>
                        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4">
                            <button
                                type="button"
                                className="w-full cursor-pointer rounded-lg bg-gray-100 py-3.5 font-medium text-text transition hover:bg-border"
                            >
                                Добавить в корзину
                            </button>
                            <button className="w-full cursor-pointer rounded-lg bg-primary py-3.5 font-medium text-white transition hover:bg-primary-hover">
                                Купить сейчас
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
