'use client';

import { useState, SubmitEvent } from 'react';
import { FiArrowRight } from 'react-icons/fi';
import { LuSparkles } from 'react-icons/lu';

const suggestions = [
    {
        label: 'Спагетти на 4 порции',
        prompt: 'Я хочу приготовить спагетти на 4 человек',
    },
    {
        label: 'Жареный рис с курицей',
        prompt: 'Что мне нужно, чтобы приготовить жареный рис с курицей?',
    },
    {
        label: 'Блинчики',
        prompt: 'Я хочу приготовить блинчики на завтрак',
    },
    {
        label: 'Полезный салат',
        prompt: 'Какие ингредиенты нужны для полезного салата?',
    },
    {
        label: 'Тако на 4 порции',
        prompt: 'Я хочу приготовить тако на 4 человек',
    },
    {
        label: 'Домашняя пицца',
        prompt: 'Что мне нужно, чтобы приготовить домашнюю пиццу?',
    },
    {
        label: 'Борщ',
        prompt: 'Какие продукты нужны для классического борща?',
    },
    {
        label: 'Сырники',
        prompt: 'Я хочу приготовить сырники на завтрак',
    },
    {
        label: 'Паста карбонара',
        prompt: 'Собери продукты для пасты карбонара на 2 порции',
    },
    {
        label: 'Куриный суп',
        prompt: 'Какие ингредиенты нужны для лёгкого куриного супа?',
    },
    {
        label: 'Омлет с овощами',
        prompt: 'Я хочу приготовить омлет с овощами на завтрак',
    },
    {
        label: 'Салат Цезарь',
        prompt: 'Что купить для салата Цезарь с курицей?',
    },
    {
        label: 'Бургеры дома',
        prompt: 'Я хочу приготовить домашние бургеры на 4 человек',
    },
    {
        label: 'Овсяная каша',
        prompt: 'Какие продукты нужны для вкусной овсяной каши с фруктами?',
    },
    {
        label: 'Плов',
        prompt: 'Какие ингредиенты нужны для плова на 4 порции?',
    },
];

type AssistentInputProps = {
    onSearch: (prompt: string) => void;
    isLoading: boolean;
};

export function AssistentInput({ onSearch, isLoading }: AssistentInputProps) {
    const [prompt, setPrompt] = useState('');

    const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
        event.preventDefault();

        const trimmedPromt = prompt.trim();

        if (!trimmedPromt || isLoading) {
            return;
        }

        onSearch(trimmedPromt);
    };
    return (
        <div>
            <form onSubmit={handleSubmit}>
                <div className="rounded-xl border border-border bg-background p-3 transition focus-within:border-primary">
                    <textarea
                        className="w-full resize-none bg-transparent px-2 py-1 text-sm text-text outline-none placeholder:text-muted disabled:cursor-not-allowed disabled:opecity-60"
                        placeholder="Я хочу приготовить спагетти на 4 персоны..."
                        rows={4}
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                        disabled={isLoading}
                    />
                    <div className="mt-2 flex items-center justify-between border-t border-border pt-3">
                        <p className="hidden text-xs text-muted sm:block">
                            Опишите, что вы хотите приготовить
                        </p>
                        <button
                            className="ml-auto flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-medium text-white transition hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-50"
                            type="button"
                            disabled={!prompt.trim() || isLoading}
                        >
                            <LuSparkles size={15} />
                            {isLoading ? 'Идет поиск...' : 'Найти'}
                            {!isLoading && <FiArrowRight size={15} />}
                        </button>
                    </div>
                </div>
            </form>
            <div className="mt-4">
                <p className="text-sm font-medium text-text">Попробуйте спросить</p>
                <div className="mt-2 flex flex-wrap gap-2">
                    {suggestions.map((suggestion) => (
                        <button
                            type="button"
                            className="rounded-full border border-border bg-card px-3 py-1.5 text-xs text-muted transition hover:border-primary hover:text-primary disabled:cursor-not-allowed disabled:opacity-50"
                            disabled={isLoading}
                            key={suggestion.label}
                            onClick={() => setPrompt(suggestion.prompt)}
                        >
                            {suggestion.label}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
}
