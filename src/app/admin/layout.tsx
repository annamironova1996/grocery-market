import { Container } from '@/components/admin/layouts/container';

export default function AdminLayout({ children }: Readonly<{ children: React.ReactNode }>) {
    return <Container>{children}</Container>;
}
