import { App, Author } from '$config/app';
import type { Blog } from '$lib/content/blog';
import { formatDate } from '$lib/date';
import { absoluteUrl } from '$lib/structured-data';
import { describeBlog } from '$lib/server/content/excerpt';
import { articleHtmlToMarkdown } from '$lib/server/content/html-to-markdown';

export function blogUrl(blog: Pick<Blog, 'id'>): string {
	return absoluteUrl(`/blogs/${blog.id}`);
}

export function blogMarkdownUrl(blog: Pick<Blog, 'id'>): string {
	return `${blogUrl(blog)}.md`;
}

export function buildBlogMarkdown(blog: Blog): string {
	const tags = blog.meta?.tags?.map((tag) => tag.name).filter(Boolean) ?? [];
	const lines = [
		`# ${blog.title}`,
		'',
		`> ${describeBlog(blog)}`,
		'',
		`- URL: ${blogUrl(blog)}`,
		`- 公開日: ${formatDate(blog.publishedAt)}`,
		`- 更新日: ${formatDate(blog.revisedAt)}`,
		...(tags.length ? [`- タグ: ${tags.join(', ')}`] : []),
		`- 著者: ${Author.name}（${Author.alternateName}） ${Author.x.url}`,
		`- サイト: ${App.name} ${absoluteUrl('/')}`,
		'',
		'---',
		'',
		articleHtmlToMarkdown(blog.content),
		''
	];
	return lines.join('\n');
}

export function buildLlmsTxt(blogs: Blog[]): string {
	const lines = [
		`# ${App.name}`,
		'',
		`> ${App.description}`,
		'',
		`著者は ${Author.name}（${Author.alternateName}）。${Author.bio}`,
		'',
		'各記事は URL の末尾に `.md` を付けると Markdown で取得できます。',
		'',
		'## Blog',
		'',
		...blogs.map((blog) => `- [${blog.title}](${blogMarkdownUrl(blog)}): ${describeBlog(blog)}`),
		'',
		'## Optional',
		'',
		`- [RSS フィード](${absoluteUrl('/feed.xml')})`,
		`- [サイトマップ](${absoluteUrl('/sitemap.xml')})`,
		`- [X](${Author.x.url})`,
		`- [GitHub](${Author.github.url})`,
		''
	];
	return lines.join('\n');
}
