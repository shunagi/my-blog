import type { EntryGenerator, RequestHandler } from './$types';
import { findBy, listAll } from '$lib/server/content/blog-repository';
import { renderArticleOgImage } from '$lib/server/og/og-image';

export const prerender = true;

export const entries: EntryGenerator = async () => {
	const blogs = await listAll({ fields: 'id' });
	return blogs.map((blog) => ({ slug: blog.id }));
};

export const GET: RequestHandler = async ({ params }) => {
	const blog = await findBy(params.slug, { fields: 'id,title,meta' });
	const png = await renderArticleOgImage({
		title: blog.title.trim(),
		tags: blog.meta?.tags?.map((tag) => tag.name).filter(Boolean) ?? []
	});

	return new Response(png, { headers: { 'Content-Type': 'image/png' } });
};
