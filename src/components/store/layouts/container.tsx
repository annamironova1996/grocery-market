import { LoginModal } from '../modals/login-modal';
import { RegisterModal } from '../modals/register-modal';
import { Footer } from './footer';
import { Header } from './header';

export function Container({ children }: { children: React.ReactNode }) {
    return (
        <>
            <Header />
            <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8">{children}</div>
            <Footer />
            <RegisterModal />
            <LoginModal />
        </>
    );
}
