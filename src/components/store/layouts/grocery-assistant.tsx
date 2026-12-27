'use client';

import { useState } from 'react';
import { FiX } from 'react-icons/fi';
import { LuSparkles } from 'react-icons/lu';
import { AssistentInput } from '../shared/assistent-input';

type GroceryAssistantProps = {
    open: boolean;
    onClose: () => void;
};
export function GroceryAssistant({ open, onClose }: GroceryAssistantProps) {
    const [isLoading, setIsLoading] = useState(false);
    return (
        <>
            <div
                onClick={onClose}
                className={`fixed inset-0 z-50 bg-black/40 transition-opacity duration-300 ${
                    open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
                }`}
            />
            <aside
                className={`fixed right-0 top-0 z-60 flex h-dvh w-full max-w-105 flex-col bg-white shadow-2xl transition-transform duration-300 ease-in-out ${
                    open ? 'translate-x-0' : 'translate-x-full'
                }`}
            >
                <div className="flex items-center justify-between border-b border-border px-5 py-5">
                    <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#E8F7EF] text-primary">
                            <LuSparkles size={18} />
                        </div>
                        <div>
                            <h2 className="text-lg font-semibold text-text">Ваш AI ассистент</h2>
                            <p className="mt-0.5 text-xs text-muted">
                                Ваш умный помощник по покупкам
                            </p>
                        </div>
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-background text-muted transition hover:bg-border hover:text-text"
                    >
                        <FiX size={19} />
                    </button>
                </div>
                <div className="flex-1 overflow-auto flex-col">
                    <div className="flex h-full flex-col p-5">
                        <div>
                            <h3 className="text-lg font-semibold">
                                Что вы хотите приготовить сегодня?
                            </h3>
                            <p className="mt-2 text-sm leading-6 text-muted">
                                Расскажите, что вы хотите приготовить, и я найду нужные продукты в
                                нашем магазине.
                            </p>
                        </div>
                        <div className="mt-6">
                            <AssistentInput
                                onSearch={(prompt) => console.log(prompt)}
                                isLoading={isLoading}
                            />
                        </div>
                    </div>
                </div>
            </aside>
        </>
    );
}
