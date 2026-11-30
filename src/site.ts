/** Personal / contact data and navigation shared by Header, Footer, Contact… */
import { homePath, translator, type Lang } from './i18n';

/** In-page sections linked from the header and footer (ids live in each section component) */
export const navItems = (lang: Lang) => {
	const t = translator(lang);
	return [
		{ id: 'servicios', label: t({ es: 'Servicios', en: 'Services' }) },
		{ id: 'proyectos', label: t({ es: 'Proyectos', en: 'Projects' }) },
		{ id: 'proceso', label: t({ es: 'Proceso', en: 'Process' }) },
		{ id: 'sobre-mi', label: t({ es: 'Sobre mí', en: 'About' }) },
		{ id: 'contacto', label: t({ es: 'Contacto', en: 'Contact' }) },
	].map((item) => ({ ...item, href: `${homePath(lang)}#${item.id}` }));
};

// TODO: real contact data
export const available = true;

export const email = 'hola@vicma.dev';

/** Data controller for the privacy notice ("responsable", LFPDPPP) */
export const owner = {
	legalName: 'Victor [Apellidos]', // TODO: full legal name
	address: 'Puebla, Puebla, México', // TODO: address for notifications (at least city/state)
};

export const privacyPath = (lang: Lang) => (lang === 'en' ? '/en/privacy/' : '/privacidad/');

export const socials = [
	{ label: 'LinkedIn', value: 'linkedin.com/in/vicma', href: 'https://www.linkedin.com/in/vicma' },
	{ label: 'GitHub', value: 'github.com/vicma', href: 'https://github.com/vicma' },
];
