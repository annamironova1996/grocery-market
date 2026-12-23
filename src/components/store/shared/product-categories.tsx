import Link from 'next/link';
import Image from 'next/image';
import { Subsection } from '../layouts/subsection';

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

export function ProductCategories() {
    return (
        <Subsection title="Категории">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-7 mt-6 gap-6">
                {categories.map((category) => (
                    <Link
                        href={`/products/${category.slug}`}
                        key={category.id}
                        className="group py-5 px-3 gap-2 rounded-lg flex flex-col justify-center items-center"
                        style={{ backgroundColor: category.background }}
                    >
                        <Image
                            src={category.image}
                            alt={`Изображение категории ${category.name}`}
                            width={100}
                            height={100}
                            className="max-w-28 object-cover group-hover:scale-108 transition"
                        />
                        <p className="text-sm font-medium text-center">{category.name}</p>
                    </Link>
                ))}
            </div>
        </Subsection>
    );
}
