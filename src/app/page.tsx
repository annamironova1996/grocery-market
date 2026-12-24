import { Container } from '@/components/store/layouts/container';
import { AboutSection } from '@/components/store/shared/about-section';
import { Banner } from '@/components/store/shared/banner';
import { NewArrivals } from '@/components/store/shared/new-arrivals';
import { ProductCategories } from '@/components/store/shared/product-categories';

export default function Home() {
    return (
        <Container>
            <Banner />
            <ProductCategories />
            <NewArrivals />
            <AboutSection />
        </Container>
    );
}
