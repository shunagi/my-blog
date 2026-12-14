import { App, Author } from '$config/app';

export type JsonLdNode = Record<string, unknown>;

export function absoluteUrl(pathOrUrl: string): string {
	return new URL(pathOrUrl, App.url).toString();
}

const personId = () => absoluteUrl('/#person');
const websiteId = () => absoluteUrl('/#website');

export function personJsonLd(): JsonLdNode {
	return {
		'@type': 'Person',
		'@id': personId(),
		name: Author.name,
		alternateName: Author.alternateName,
		jobTitle: Author.jobTitle,
		description: Author.bio,
		url: absoluteUrl('/'),
		sameAs: [Author.x.url, Author.github.url]
	};
}

export function websiteJsonLd(): JsonLdNode {
	return {
		'@type': 'WebSite',
		'@id': websiteId(),
		name: App.name,
		url: absoluteUrl('/'),
		description: App.description,
		inLanguage: App.language,
		author: { '@id': personId() },
		publisher: { '@id': personId() }
	};
}

type BlogPostingInput = {
	path: string;
	title: string;
	description: string;
	image: string[];
	publishedAt: string;
	revisedAt: string;
	tags: string[];
};

export function blogPostingJsonLd(input: BlogPostingInput): JsonLdNode {
	const url = absoluteUrl(input.path);
	return {
		'@type': 'BlogPosting',
		'@id': `${url}#article`,
		mainEntityOfPage: url,
		url,
		headline: input.title,
		description: input.description,
		image: input.image,
		datePublished: input.publishedAt,
		dateModified: input.revisedAt,
		inLanguage: App.language,
		keywords: input.tags,
		author: { '@id': personId() },
		publisher: { '@id': personId() },
		isPartOf: { '@id': websiteId() }
	};
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]): JsonLdNode {
	return {
		'@type': 'BreadcrumbList',
		itemListElement: items.map((item, index) => ({
			'@type': 'ListItem',
			position: index + 1,
			name: item.name,
			item: absoluteUrl(item.path)
		}))
	};
}

export function serializeJsonLd(nodes: JsonLdNode[]): string {
	const json = JSON.stringify({ '@context': 'https://schema.org', '@graph': nodes });
	// 記事タイトル等に "</script>" が含まれても script 要素を閉じさせない
	return json.replace(/</g, '\\u003c');
}
