import { Locale } from "../../../../../core/i18n/locale.types";
import { HEADER_COPY, HeaderCopy } from "../../header.copy";

export interface MenuDrawerCopy extends HeaderCopy {
	languageLabel: string;
	lightModeLabel: string;
	darkModeLabel: string;
}

export const MENU_DRAWER_COPY: Record<Locale, MenuDrawerCopy> = {
	pt: {
		...HEADER_COPY.pt,
		languageLabel: 'Idioma',
		lightModeLabel: 'Modo claro',
		darkModeLabel: 'Modo escuro',
	},
	en: {
		...HEADER_COPY.en,
		languageLabel: 'Language',
		lightModeLabel: 'Light mode',
		darkModeLabel: 'Dark mode',
	},
	es: {
		...HEADER_COPY.es,
		languageLabel: 'Idioma',
		lightModeLabel: 'Modo claro',
		darkModeLabel: 'Modo oscuro',
	},
};