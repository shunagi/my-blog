import { App } from '$config/app';
import { absoluteUrl, personJsonLd, websiteJsonLd, type JsonLdNode } from '$lib/structured-data';

const DEFAULT_OG_IMAGE_PATH = '/ogp.webp';

export type ArticleSeo = {
	publishedTime: string;
	modifiedTime: string;
	tags: string[];
};

export type AlternateLink = {
	type: string;
	href: string;
	title?: string;
};

export type Seo = {
	pageTitle: string;
	description: string;
	ogImage: string;
	ogType: 'website' | 'article';
	article?: ArticleSeo;
	alternates: AlternateLink[];
	jsonLd: JsonLdNode[];
};

type BuildSeoInput = {
	title?: string;
	description?: string;
	ogImage?: string;
	article?: ArticleSeo;
	alternates?: AlternateLink[];
	jsonLd?: JsonLdNode[];
};

export function buildSeo(input: BuildSeoInput = {}): Seo {
	return {
		pageTitle: input.title ? `${input.title} | ${App.name}` : App.name,
		description: input.description || App.description,
		ogImage: absoluteUrl(input.ogImage ?? DEFAULT_OG_IMAGE_PATH),
		ogType: input.article ? 'article' : 'website',
		article: input.article,
		alternates: input.alternates ?? [],
		jsonLd: [websiteJsonLd(), personJsonLd(), ...(input.jsonLd ?? [])]
	};
}

export const defaultSeo: Seo = buildSeo();
