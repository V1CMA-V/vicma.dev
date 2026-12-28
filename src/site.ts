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

/** Project types offered in the contact form; `id` lets Services preselect one ("Cotizar") */
export type ProjectTypeId = 'web' | 'mobile' | 'backend' | 'other';

export const projectTypes = (lang: Lang): { id: ProjectTypeId; label: string }[] => {
	const t = translator(lang);
	return [
		{ id: 'web', label: t({ es: 'Sitio o app web', en: 'Website or web app' }) },
		{ id: 'mobile', label: t({ es: 'App móvil', en: 'Mobile app' }) },
		{ id: 'backend', label: t({ es: 'Backend / API', en: 'Backend / API' }) },
		{ id: 'other', label: t({ es: 'Otro', en: 'Other' }) },
	];
};

export const available = true;

export const email = 'vicma.dev@hotmail.com';

/** WhatsApp number in international format (52 = Mexico), as wa.me expects it */
const whatsapp = '525560908911';

/** Opens a chat with a prefilled greeting in the page language */
export const whatsappUrl = (lang: Lang) =>
	`https://wa.me/${whatsapp}?text=${encodeURIComponent(
		translator(lang)({
			es: 'Hola, Víctor. Vi tu portafolio y me gustaría platicar sobre un proyecto.',
			en: "Hi Víctor, I saw your portfolio and I'd like to talk about a project.",
		}),
	)}`;

/** Data controller for the privacy notice ("responsable", LFPDPPP) */
export const owner = {
	legalName: 'Víctor Manuel Martínez Cruz',
	address: 'Puebla, Puebla, México', // TODO: full address for notifications; then drop the "pending" note in Privacy.astro
};

export const privacyPath = (lang: Lang) => (lang === 'en' ? '/en/privacy/' : '/privacidad/');

export const socials = [
	{ label: 'LinkedIn', value: 'linkedin.com/in/v1cma', href: 'https://www.linkedin.com/in/v1cma' },
	{ label: 'GitHub', value: 'github.com/V1CMA-V', href: 'https://github.com/V1CMA-V' },
];
