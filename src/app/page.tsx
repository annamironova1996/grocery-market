import { Container } from '@/components/store/layouts/container';
import { Banner } from '@/components/store/shared/banner';
import { ProductCategories } from '@/components/store/shared/product-categories';

export default function Home() {
    return (
        <Container>
            <Banner />
            <ProductCategories />
        </Container>
    );
}
