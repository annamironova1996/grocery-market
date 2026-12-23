import type { Metadata } from 'next';
import { Manrope } from 'next/font/google';
import './globals.css';

const manrope = Manrope({
    variable: '--font-manrope',
    subsets: ['latin', 'cyrillic'],
    weight: ['300', '400', '500', '600', '700', '800'],
});

export const metadata: Metadata = {
    title: 'Онлайн-магазин доставки продуктов',
    description:
        'Заказывайте свежие продукты онлайн с быстрой доставкой на дом. Широкий ассортимент продуктов, удобное оформление заказа и выгодные цены.',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
    function cn(
        arg0: string,
        arg1: string,
        variable: any,
        arg3: string,
        variable1: any
    ): string | undefined {
        throw new Error('Function not implemented.');
    }

    return (
        <html lang="ru" className={`h-full antialiased ${manrope.variable} font-sans`}>
            <body className="min-h-full flex flex-col">{children}</body>
        </html>
    );
}
