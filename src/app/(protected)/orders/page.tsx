import { Container } from '@/components/store/layouts/container';
import { FaBox, FaCheckCircle, FaClock, FaTruck } from 'react-icons/fa';

const orders = [
    {
        id: 'ORD-1001',
        items: [
            {
                product: { name: 'Молоко пастеризованное 3.2%, 1 л' },
                quantity: 2,
            },
            {
                product: { name: 'Хлеб цельнозерновой' },
                quantity: 1,
            },
        ],
        address: {
            firstName: 'Дмитрий',
            lastName: 'Волков',
            street: 'ул. Ленина, д. 5, кв. 19',
            city: 'Казань',
        },
        amount: 3000,
        paymentType: 'Credit Card',
        orderDate: '25 декабря 2026',
        isPaid: true,
        status: 'delivered',
    },
    {
        id: 'ORD-1002',
        items: [
            {
                product: { name: 'Яйца куриные С0, 10 шт.' },
                quantity: 1,
            },
            {
                product: { name: 'Бананы, 1 кг' },
                quantity: 2,
            },
        ],
        address: {
            firstName: 'Дмитрий',
            lastName: 'Волков',
            street: 'ул. Ленина, д. 5, кв. 19',
            city: 'Казань',
        },
        amount: 4500,
        paymentType: 'PayPal',
        orderDate: '24 декабря 2026',
        isPaid: true,
        status: 'out-for-delivery',
    },
    {
        id: 'ORD-1003',
        items: [
            {
                product: { name: 'Помидоры черри, 250 г' },
                quantity: 3,
            },
            {
                product: { name: 'Оливковое масло Extra Virgin, 500 мл' },
                quantity: 1,
            },
        ],
        address: {
            firstName: 'Дмитрий',
            lastName: 'Волков',
            street: 'ул. Ленина, д. 5, кв. 19',
            city: 'Казань',
        },
        amount: 1850,
        paymentType: 'Cash on Delivery',
        orderDate: '23 декабря 2026',
        isPaid: false,
        status: 'processing',
    },
];

export default function OrdersPage() {
    return (
        <Container>
            <div className="mx-auto max-w-6xl px-4 py-8 md:px-8 md:py-10">
                <div className="mb-8">
                    <p className="text-sm font-medium text-primary">Ваши покупки</p>
                    <h1 className="mt-1 text-2xl font-semibold text-text md:text-2xl">
                        Мои заказы
                    </h1>
                    <p className="mt-2 text-sm text-muted">
                        Просматривайте и отслеживайте ваши заказы продуктов
                    </p>
                </div>
                <div className="space-y-5">
                    {orders.map((order) => (
                        <div
                            key={order.id}
                            className="overflow-hidden rounded-xl border border-border bg-card"
                        >
                            <div className="flex flex-col gap-3 border-b border-border bg-background px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                                <div className="flex items-center gap-3">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                                        <FaBox size={17} />
                                    </div>
                                    <div>
                                        <p className="text-sm font-semibold text-text">
                                            Заказ № {order.id}
                                        </p>
                                        <p className="text-xs text-muted">
                                            Оформлен {order.orderDate}
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2">
                                    {order.status === 'delivered' && (
                                        <>
                                            <FaCheckCircle className="text-success" size={14} />
                                            <span className="text-sm font-medium text-success">
                                                Доставлен
                                            </span>
                                        </>
                                    )}
                                    {order.status === 'out-for-delivery' && (
                                        <>
                                            <FaTruck className="text-primary" size={14} />
                                            <span className="text-sm font-medium text-primary">
                                                В пути
                                            </span>
                                        </>
                                    )}
                                    {order.status === 'processing' && (
                                        <>
                                            <FaClock className="text-accent" size={14} />
                                            <span className="text-sm font-medium text-accent">
                                                Собираем
                                            </span>
                                        </>
                                    )}
                                </div>
                            </div>
                            <div className="grid gap-6 p-5 md:grid-cols-[1.5fr_1fr_1fr]">
                                <div>
                                    <h3 className="mb-3 text-sm font-semibold text-text">Товары</h3>
                                    <div className="space-y-3">
                                        {order.items.map((item, i) => (
                                            <div
                                                key={i}
                                                className="flex items-center gap-3 space-y-3"
                                            >
                                                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-background">
                                                    <FaBox size={14} className="text-primary" />
                                                </div>
                                                <div>
                                                    <p className="text-sm font-medium text-text">
                                                        {item.product.name}
                                                    </p>
                                                    <p className="text-xs text-muted">
                                                        Количество: {item.quantity}
                                                    </p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                <div>
                                    <h3 className="mb-3 text-sm font-semibold text-text">
                                        Адрес доставки
                                    </h3>
                                    <div className="text-sm leading-6 text-muted">
                                        <p className="font-medium text-text">
                                            {order.address.firstName} {order.address.lastName}
                                        </p>
                                        <p>
                                            {order.address.city}, {order.address.street}
                                        </p>
                                    </div>
                                </div>
                                <div>
                                    <h3 className="mb-3 text-sm font-semibold text-text">
                                        Детали заказа
                                    </h3>
                                    <div className="space-y-2 text-sm">
                                        <div className="flex justify-between gap-4">
                                            <span className="text-muted">Итого</span>
                                            <span className="font-semibold text-text">
                                                {order.amount} ₽
                                            </span>
                                        </div>
                                        <div className="flex justify-between gap-4">
                                            <span className="text-muted">Оплата</span>
                                            <span className="text-text">{order.paymentType}</span>
                                        </div>
                                        <div className="flex justify-between gap-4">
                                            <span className="text-muted">Статус заказа</span>
                                            <span
                                                className={`font-medium ${
                                                    order.isPaid ? 'text-success' : 'text-accent'
                                                }`}
                                            >
                                                {order.isPaid ? 'Оплачено' : 'Ожидает оплаты'}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="border-t border-border px-5 py-4">
                                <p className="text-sm text-muted">
                                    {order.items.length}{' '}
                                    {order.items.length === 1 ? 'товар' : 'товаров'} в этом заказе
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </Container>
    );
}
