import { FiGrid, FiBox, FiShoppingCart, FiUsers } from 'react-icons/fi';

export const navigationLinksShop = [
    { href: '/', name: 'Главная' },
    { href: '/products', name: 'Товары' },
    { href: '/contacts', name: 'Контакты' },
];

export const navigationLinksAdmin = [
    {
        name: 'Управление',
        href: '/admin',
        icon: FiGrid,
    },
    {
        name: 'Товары',
        href: '/admin/products',
        icon: FiBox,
    },
    {
        name: 'Заказы',
        href: '/admin/orders',
        icon: FiShoppingCart,
    },
    {
        name: 'Пользователи',
        href: '/admin/customers',
        icon: FiUsers,
    },
];
