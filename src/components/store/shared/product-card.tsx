import Link from 'next/link';
import Image from 'next/image';
import { IoCartOutline } from 'react-icons/io5';

type ProductCardType = {
    id: number;
    name: string;
    category: string;
    price: number;
    oldPrice: number | null;
    image: string;
    unit: number | string;
    slug: string;
};

type ProductCardProps = {
    product: ProductCardType;
};

export function ProductCard({ product }: ProductCardProps) {
    return (
        <div className="border border-gray-500/20 rounded-md md:px-4 px-3 py-2 bg-white w-full">
            <Link
                href={`/products/${product.slug}`}
                className="group flex items-center justify-center px-2"
            >
                <Image
                    src={product.image}
                    className="group-hover:scale-105 transition w-40 h-40 object-contain"
                    alt={product.name}
                    width={400}
                    height={400}
                />
            </Link>
            <div className="text-gray-500/60 text-sm">
                <p>{product.category}</p>
                <p className="text-gray-700 font-medium text-lg truncate w-full">{product.name}</p>
                <div className="flex items-end justify-between mt-3">
                    <p className="md:text-xl text-base font-medium text-primary">
                        {product.price} ₽
                        {product.oldPrice && (
                            <span className="text-gray-500/60 md:text-sm text-xs line-through">
                                {' '}
                                {product.oldPrice} ₽
                            </span>
                        )}
                    </p>
                    <div className="text-primary">
                        <button className="group flex items-center justify-center gap-1 bg-[#E8F7EF] border border-primary-hover w-8.5 h-8.5 rounded text-primary font-medium transition hover:bg-primary-hover cursor-pointer">
                            <IoCartOutline size={16} className="text-primary transition group-hover:text-white" />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
