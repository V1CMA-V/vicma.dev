import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from './i18n';

export type ProjectEntry = CollectionEntry<'projects'>;

/** Screens drawn by the placeholder phone when a mobile project has no screenshots yet */
export const PLACEHOLDER_SCREENS = 4;

/** Entry ids look like "es/clinica-dental" */
export const projectLang = (entry: ProjectEntry) => entry.id.split('/')[0] as Lang;
export const projectSlug = (entry: ProjectEntry) => entry.id.split('/').slice(1).join('/');

export const projectPath = (lang: Lang, slug: string) => (lang === 'en' ? `/en/projects/${slug}/` : `/proyectos/${slug}/`);
export const projectUrl = (entry: ProjectEntry) => projectPath(projectLang(entry), projectSlug(entry));

export const screenCount = (entry: ProjectEntry) =>
	entry.data.kind === 'mobile' ? entry.data.screens?.length || PLACEHOLDER_SCREENS : 1;

/** Published projects of one language, in display order */
export const getProjects = async (lang: Lang) =>
	(await getCollection('projects', (e) => projectLang(e) === lang && !e.data.draft)).sort(
		(a, b) => a.data.order - b.data.order,
	);

/** Same project in another language (matched by `key`) */
export const getTranslation = async (entry: ProjectEntry, lang: Lang) =>
	(await getProjects(lang)).find((e) => e.data.key === entry.data.key);
