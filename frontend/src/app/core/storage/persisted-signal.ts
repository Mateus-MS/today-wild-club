import { effect, signal, WritableSignal } from '@angular/core';

interface PersistedSignalOptions<T extends string> {
    key: string;
    allowed: readonly T[];
    fallback: () => T;
    onChange?: (value: T) => void;
}

export function persistedSignal<T extends string>(options: PersistedSignalOptions<T>): WritableSignal<T> {
    const { key, allowed, fallback, onChange } = options;

    const state = signal<T>(load());

    effect(() => {
        const current = state();

        onChange?.(current);

        try {
            localStorage.setItem(key, current);
        } catch {
            // Ignore storage errors
        }
    })

    return state;

    function load(): T{
        try {
            const saved = localStorage.getItem(key);
            if(saved !== null && (allowed as readonly string[]).includes(saved)) {
                return saved as T;
            }
        } catch {
            // Ignore storage errors
        }

        return fallback();
    }
}