'use client';

import { useAuthModal } from '@/store/auth-modal-store';
import { useState } from 'react';
import { ModalContainer } from './modal-container';
import { Field, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { FiUser } from 'react-icons/fi';

export function RegisterModal() {
    const { isRegisterOpen, closeRegister, openLogin } = useAuthModal();

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = (e: React.SubmitEvent) => {
        e.preventDefault();

        console.log({ name, email, password });
    };

    const handleLogin = () => {
        closeRegister();
        openLogin();
    };
    return (
        <ModalContainer isOpen={isRegisterOpen} onClose={closeRegister}>
            <div className="rounded-2xl bg-white p-6 shadow-2xl sm:p-8">
                <div className="mb-7 text-center">
                    <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary">
                        <FiUser size={22} className="text-white" />
                    </div>
                    <h2 className="text-2xl font-semibold text-text">Создать аккаунт</h2>
                    <p className="mt-2 text-sm text-muted">
                        Присоединяйтесь к нам и начните покупки уже сегодня
                    </p>
                </div>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <Field data-invalid>
                        <FieldLabel htmlFor="name">Имя</FieldLabel>
                        <Input
                            id="name"
                            name="name"
                            placeholder="Иван"
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                            aria-invalid
                        />
                    </Field>
                    <Field data-invalid>
                        <FieldLabel htmlFor="email">Электронная почта</FieldLabel>
                        <Input
                            id="email"
                            name="email"
                            placeholder="ivan@mail.ru"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            aria-invalid
                        />
                    </Field>
                    <Field data-invalid>
                        <FieldLabel htmlFor="password">Пароль</FieldLabel>
                        <Input
                            id="password"
                            name="password"
                            placeholder="*********"
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            aria-invalid
                        />
                    </Field>
                    <button
                        type="submit"
                        className="w-full cursor-pointer rounded-lg bg-primary py-3 font-medium text-white transition hover:bg-primary-hover"
                    >
                        Создать аккаунт
                    </button>
                    <p className="mt-6 text-center text-sm text-muted">
                        Уже есть аккаунт?{' '}
                        <button
                            type="button"
                            className="cursor-pointer font-medium text-primary hover:underline"
                            onClick={handleLogin}
                        >
                            Войти
                        </button>
                    </p>
                </form>
            </div>
        </ModalContainer>
    );
}
