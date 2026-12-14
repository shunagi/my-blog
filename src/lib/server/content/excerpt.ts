import * as cheerio from 'cheerio';
import type { Blog } from '$lib/content/blog';

const DEFAULT_MAX_LENGTH = 120;

export function excerptFromHtml(html: string, maxLength = DEFAULT_MAX_LENGTH): string {
	const $ = cheerio.load(html, null, false);
	// コードや埋め込みは文章の要約にならないので除く
	$('pre, script, style, iframe, figure, sup').remove();
	const text = $.root().text().replace(/\s+/g, ' ').trim();
	const chars = Array.from(text);
	return chars.length > maxLength ? `${chars.slice(0, maxLength).join('')}…` : text;
}

export function describeBlog(blog: Pick<Blog, 'content' | 'meta'>): string {
	return blog.meta?.description?.trim() || excerptFromHtml(blog.content ?? '');
}
