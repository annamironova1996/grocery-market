'use client';

import { useState } from 'react';
import { RiArrowRightDoubleFill } from 'react-icons/ri';
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from '@/components/ui/accordion';
import { Field, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Checkbox } from '@/components/ui/checkbox';
import { Slider } from '@/components/ui/slider';
import { Input } from '@/components/ui/input';

const categories = [
    {
        id: 1,
        name: 'Свежие фрукты',
        slug: 'fruits',
        image: '/images/fruits.png',
        background: '#FEF6DA',
    },
    {
        id: 2,
        name: 'Овощи',
        slug: 'vegetables',
        image: '/images/vegetables.png',
        background: '#FEE0E0',
    },
    {
        id: 3,
        name: 'Выпечка',
        slug: 'baked-foods',
        image: '/images/baked-foods.png',
        background: '#FCE8D5',
    },
    {
        id: 4,
        name: 'Крупы',
        slug: 'cereals',
        image: '/images/cereals.png',
        background: '#E8F3E0',
    },
    {
        id: 5,
        name: 'Молочные продукты',
        slug: 'dairy-products',
        image: '/images/dairy-products.png',
        background: '#E3F2FD',
    },
    {
        id: 6,
        name: 'Напитки',
        slug: 'drinks',
        image: '/images/drinks.png',
        background: '#E0F7FA',
    },
    {
        id: 7,
        name: 'Быстрая еда',
        slug: 'instant-foods',
        image: '/images/instant-foods.png',
        background: '#F3E8FF',
    },
];

export function FilterOptions() {
    const [isShowFilter, setIsShowFilter] = useState(false);
    return (
        <aside className="w-full md:min-w-60 md:max-w-60">
            <button
                onClick={() => setIsShowFilter((prev) => !prev)}
                className="mb-4 flex items-center gap-2 text-xl font-semibold text-text md:cursor-default"
            >
                <RiArrowRightDoubleFill
                    className={`text-primary transition-transform duration-300 md:hidden ${
                        isShowFilter && 'rotate-90'
                    }`}
                />
            </button>
            <div className={`space-y-6 md:block ${isShowFilter ? 'block' : 'hidden'}`}>
                <div className="rounded-xl border border-border bg-card p-5">
                    <Accordion defaultValue={['categories']}>
                        <AccordionItem value="categories">
                            <AccordionTrigger>Категории</AccordionTrigger>
                            <AccordionContent>
                                <div className="space-y-2">
                                    {categories.map((category) => (
                                        <FieldGroup className="mx-auto w-56" key={category.id}>
                                            <Field orientation="horizontal">
                                                <Checkbox
                                                    id={`${category.id}-${category.slug}`}
                                                    name="terms-checkbox-basic"
                                                />
                                                <FieldLabel
                                                    htmlFor={`${category.id}-${category.slug}`}
                                                >
                                                    {category.name}
                                                </FieldLabel>
                                            </Field>
                                        </FieldGroup>
                                    ))}
                                </div>
                            </AccordionContent>
                        </AccordionItem>
                    </Accordion>

                    <p className="py-2.5 text-left text-sm font-medium">Цена</p>
                    <div className="grid grid-cols-2 gap-3 py-2.5">
                        <Input type="number" />
                        <Input type="number" />
                    </div>
                    <Slider
                        defaultValue={[25, 50]}
                        max={100}
                        step={5}
                        className="mx-auto w-full max-w-xs py-2.5"
                    />
                </div>
            </div>
        </aside>
    );
}
