import type { PageServerLoad } from './$types';
import { App } from '$config/app';
import { articleOgImagePath, buildSeo } from '$lib/seo';
import { absoluteUrl, blogPostingJsonLd, breadcrumbJsonLd } from '$lib/structured-data';
import { findBy } from '$lib/server/content/blog-repository';
import { describeBlog } from '$lib/server/content/excerpt';
import { transformArticleHtml } from '$lib/server/content/transform-article-html';

export const load: PageServerLoad = async ({ params }) => {
	const blog = await findBy(params.slug);
	const transformedContent = await transformArticleHtml(blog.content);

	const path = `/blogs/${blog.id}`;
	const description = describeBlog(blog);
	const ogImage = articleOgImagePath(blog);
	const coverImage = blog.meta?.image?.url ?? blog.eyecatch?.url;
	const tags = blog.meta?.tags?.map((tag) => tag.name).filter(Boolean) ?? [];

	return {
		...blog,
		content: transformedContent,
		seo: buildSeo({
			title: blog.title,
			description,
			ogImage,
			article: {
				publishedTime: blog.publishedAt,
				modifiedTime: blog.revisedAt,
				tags
			},
			alternates: [{ type: 'text/markdown', href: absoluteUrl(`${path}.md`), title: blog.title }],
			jsonLd: [
				blogPostingJsonLd({
					path,
					title: blog.title,
					description,
					image: [absoluteUrl(ogImage), ...(coverImage ? [coverImage] : [])],
					publishedAt: blog.publishedAt,
					revisedAt: blog.revisedAt,
					tags
				}),
				breadcrumbJsonLd([
					{ name: App.name, path: '/' },
					{ name: 'Blog', path: '/blogs' },
					{ name: blog.title, path }
				])
			]
		})
	};
};

export const prerender = 'auto';
