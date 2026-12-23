type SubsectionProps = {
    title: string;
    children: React.ReactNode;
};

export function Subsection({ title, children }: SubsectionProps) {
    return (
        <section className="mt-16">
            <h2 className="text-2xl md:text-3xl font-medium">{title}</h2>
            {children}
        </section>
    );
}
