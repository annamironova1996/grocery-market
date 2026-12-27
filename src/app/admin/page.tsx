import { FiBox, FiShoppingBag, FiUsers } from 'react-icons/fi';

const stats = [
    {
        title: 'Всего клиентов',
        value: '1 248',
        icon: FiUsers,
        description: '+12,5% с прошлого месяца',
    },
    {
        title: 'Всего заказов',
        value: '3 642',
        icon: FiShoppingBag,
        description: '+8,2% с прошлого месяца',
    },
    {
        title: 'Всего товаров',
        value: '286',
        icon: FiBox,
        description: '+14 новых товаров',
    },
];

export default function Dashboard() {
    return (
        <div className="min-h-screen bg-background p-4 sm:p-6 lg:p-8">
            <div className="mb-8">
                <h1 className="text-2xl sm:text-3xl font-semibold text-text">
                    Административная панель
                </h1>
                <p className="mt-1 text-sm text-muted">
                    С возвращением! Вот что происходит в вашем магазине.
                </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                {stats.map((stat) => {
                    const Icon = stat.icon;

                    return (
                        <div
                            key={stat.title}
                            className="rounded-xl border border-border bg-card p-5"
                        >
                            <div className="flex items-center justify-between">
                                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#E8F7EF] text-primary">
                                    <Icon size={22} />
                                </div>
                            </div>

                            <div className="mt-5">
                                <p className="text-sm text-muted">{stat.title}</p>
                                <h2 className="mt-1 text-2xl font-semibold text-text">
                                    {stat.value}
                                </h2>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
