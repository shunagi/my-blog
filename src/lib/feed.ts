import { cdata, escapeXml } from '$lib/xml';

export type FeedChannel = {
	title: string;
	link: string;
	selfLink: string;
	description: string;
	language: string;
	lastBuildDate?: string;
};

export type FeedItem = {
	title: string;
	link: string;
	description: string;
	contentHtml: string;
	publishedAt: string;
	author: string;
	categories: string[];
};

export function buildRssXml(channel: FeedChannel, items: FeedItem[]): string {
	const itemXml = items
		.map((item) =>
			[
				'<item>',
				`<title>${escapeXml(item.title)}</title>`,
				`<link>${escapeXml(item.link)}</link>`,
				`<guid isPermaLink="true">${escapeXml(item.link)}</guid>`,
				`<pubDate>${new Date(item.publishedAt).toUTCString()}</pubDate>`,
				`<dc:creator>${escapeXml(item.author)}</dc:creator>`,
				...item.categories.map((category) => `<category>${escapeXml(category)}</category>`),
				`<description>${escapeXml(item.description)}</description>`,
				`<content:encoded>${cdata(item.contentHtml)}</content:encoded>`,
				'</item>'
			].join('')
		)
		.join('');

	const lastBuildDate = channel.lastBuildDate
		? `<lastBuildDate>${new Date(channel.lastBuildDate).toUTCString()}</lastBuildDate>`
		: '';

	return [
		'<?xml version="1.0" encoding="UTF-8"?>',
		'<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:content="http://purl.org/rss/1.0/modules/content/" xmlns:dc="http://purl.org/dc/elements/1.1/">',
		'<channel>',
		`<title>${escapeXml(channel.title)}</title>`,
		`<link>${escapeXml(channel.link)}</link>`,
		`<atom:link href="${escapeXml(channel.selfLink)}" rel="self" type="application/rss+xml"/>`,
		`<description>${escapeXml(channel.description)}</description>`,
		`<language>${escapeXml(channel.language)}</language>`,
		lastBuildDate,
		itemXml,
		'</channel>',
		'</rss>'
	].join('');
}
