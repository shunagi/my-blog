import type { RequestHandler } from './$types';
import { App, Author } from '$config/app';
import { buildRssXml } from '$lib/feed';
import { absoluteUrl } from '$lib/structured-data';
import { listAll } from '$lib/server/content/blog-repository';
import { describeBlog } from '$lib/server/content/excerpt';
import { linkFootnotesInHtml } from '$lib/server/content/link-footnotes';
import { sanitizeArticleHtml } from '$lib/server/content/sanitize-article-html';
import { blogUrl } from '$lib/server/content/markdown-document';

export const prerender = true;

export const GET: RequestHandler = async () => {
	// fields に meta.tags を指定すると参照先が空オブジェクトで返るため meta ごと取得する
	const blogs = await listAll({ fields: 'id,title,content,publishedAt,revisedAt,meta' });

	const xml = buildRssXml(
		{
			title: App.name,
			link: absoluteUrl('/'),
			selfLink: absoluteUrl('/feed.xml'),
			description: App.description,
			language: App.language,
			lastBuildDate: blogs
				.map((blog) => blog.revisedAt)
				.sort()
				.at(-1)
		},
		blogs.map((blog) => ({
			title: blog.title,
			link: blogUrl(blog),
			description: describeBlog(blog),
			// シンタックスハイライト済み HTML はインライン style だらけでリーダーで崩れるため、整形前の本文を配信する
			contentHtml: linkFootnotesInHtml(sanitizeArticleHtml(blog.content)),
			publishedAt: blog.publishedAt,
			author: Author.name,
			categories: blog.meta?.tags?.map((tag) => tag.name).filter(Boolean) ?? []
		}))
	);

	return new Response(xml, {
		headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' }
	});
};
