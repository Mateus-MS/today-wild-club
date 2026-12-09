import { computed, Injectable } from "@angular/core";
import { ThemeMode, THEMES } from "./theme.types";
import { persistedSignal } from "../storage/persisted-signal";

@Injectable({ providedIn: 'root' })
export class ThemeService {
	readonly theme = persistedSignal<ThemeMode>({
		key: 'app_theme',
		allowed: THEMES,
		fallback: () =>
			typeof window !== 'undefined' && window.matchMedia?.('(prefers-color-scheme: dark)').matches
				? 'dark'
				: 'light',
		onChange: (theme) => {
			if (typeof document !== 'undefined') {
				document.documentElement.classList.toggle('dark-theme', theme === 'dark');
			}
		},
	});

	readonly isDark = computed(() => this.theme() === 'dark');

	setTheme(next: ThemeMode): void {
		this.theme.set(next);
	}
}