'use client';

import { Field, FieldDescription, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { useState } from 'react';
import { IoClose } from 'react-icons/io5';

type AddAddressModalProps = {
    isOpen: boolean;
    onClose: () => void;
};

export function AddressModal({ isOpen, onClose }: AddAddressModalProps) {
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        phone: '',
        street: '',
        city: '',
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = (e: React.SubmitEvent) => {
        e.preventDefault();

        console.log(formData);

        onClose();
    };

    if (!isOpen) return null;

    return (
        <div
            onClick={onClose}
            className="fixed inset-0 z-100 flex items-center justify-center bg-black/40 px-4 backdrop-blur-sm"
        >
            <div className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto hide-scrollbar rounded-2xl bg-white p-6 shadow-2xl sm:p-8" onClick={(e) => e.stopPropagation()}>
                <button
                    type="button"
                    className="absolute right-4 top-4 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-background text-muted transition hover:bg-border"
                    onClick={onClose}
                >
                    <IoClose size={20} />
                </button>
                <div className="mb-6">
                    <h2 className="text-2xl font-semibold text-text">Добавить новый адрес</h2>
                    <p className="mt-1 text-sm text-muted">Укажите адрес доставки ниже</p>
                </div>
                <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <Field data-invalid>
                            <FieldLabel htmlFor="firstName">Имя</FieldLabel>
                            <Input
                                id="firstName"
                                name="firstName"
                                placeholder="Иван"
                                type="text"
                                value={formData.firstName}
                                onChange={handleChange}
                                required
                                aria-invalid
                            />
                        </Field>
                        <Field data-invalid>
                            <FieldLabel htmlFor="lastName">Фамилия</FieldLabel>
                            <Input
                                id="lastName"
                                name="lastName"
                                placeholder="Иванов"
                                type="text"
                                value={formData.lastName}
                                onChange={handleChange}
                                required
                                aria-invalid
                            />
                        </Field>
                    </div>
                    <Field data-invalid>
                        <FieldLabel htmlFor="phone">Номер телефона</FieldLabel>
                        <Input
                            id="phone"
                            name="phone"
                            placeholder="+7 999 999 99 99"
                            type="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            required
                            aria-invalid
                        />
                    </Field>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <Field data-invalid>
                            <FieldLabel htmlFor="city">Город</FieldLabel>
                            <Input
                                id="city"
                                name="city"
                                placeholder="Москва"
                                type="text"
                                value={formData.city}
                                onChange={handleChange}
                                required
                                aria-invalid
                            />
                        </Field>
                        <Field data-invalid>
                            <FieldLabel htmlFor="street">Улица</FieldLabel>
                            <Input
                                id="street"
                                name="street"
                                placeholder="ул. Фабричная, д.10"
                                type="text"
                                value={formData.street}
                                onChange={handleChange}
                                required
                                aria-invalid
                            />
                        </Field>
                    </div>
                    <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
                        <button
                            type="button"
                            onClick={onClose}
                            className="w-full cursor-pointer rounded-lg border border-border px-5 py-3 text-sm font-medium text-text transition hover:bg-background sm:w-auto"
                        >
                            Отмена
                        </button>
                        <button
                            type="submit"
                            className="w-full cursor-pointer rounded-lg bg-primary px-6 py-3 text-sm font-medium text-white transition hover:bg-primary-hover sm:w-auto"
                        >
                            Сохранить адрес
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
