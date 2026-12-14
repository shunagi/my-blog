import { App } from '$config/app';
import { absoluteUrl, personJsonLd, websiteJsonLd, type JsonLdNode } from '$lib/structured-data';

export const DEFAULT_OG_IMAGE_PATH = '/og/default.png';

// 画像は記事ごとに同じ URL で配信するため、タイトル変更時に SNS 側のキャッシュを更新させるクエリを付ける
export function articleOgImagePath(blog: { id: string; revisedAt: string }): string {
	return `/og/blogs/${blog.id}.png?v=${new Date(blog.revisedAt).getTime()}`;
}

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
