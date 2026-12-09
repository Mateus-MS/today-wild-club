import { Locale } from "../../../core/i18n/locale.types";

export interface HeaderCopy {
    shopLabel: string;
    necklacesLabel: string;
    ringsLabel: string;
    signInLabel: string;
    signUpLabel: string;
}

export const HEADER_COPY: Record<Locale, HeaderCopy> = {
    pt: {
        shopLabel: 'Loja',
        necklacesLabel: 'Colares',
        ringsLabel: 'Anéis',
        signInLabel: 'Entrar',
        signUpLabel: 'Criar conta',
    },
    en: {
        shopLabel: 'Shop',
        necklacesLabel: 'Necklaces',
        ringsLabel: 'Rings',
        signInLabel: 'Sign in',
        signUpLabel: 'Create account',
    },
    es: {
        shopLabel: 'Tienda',
        necklacesLabel: 'Collares',
        ringsLabel: 'Anillos',
        signInLabel: 'Iniciar sesión',
        signUpLabel: 'Crear cuenta',
    },
}