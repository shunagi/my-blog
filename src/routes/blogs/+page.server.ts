import type { PageServerLoad } from './$types';
import { buildSeo } from '$lib/seo';
import { breadcrumbJsonLd } from '$lib/structured-data';
import { App } from '$config/app';
import { listAll } from '$lib/server/content/blog-repository';

export const load: PageServerLoad = async () => {
	// 一覧から全記事へ内部リンクを張り、sitemap 以外からもクロールされるようにする
	const contents = await listAll({ fields: 'id,title,publishedAt' });

	return {
		contents,
		seo: buildSeo({
			title: 'Blog',
			jsonLd: [
				breadcrumbJsonLd([
					{ name: App.name, path: '/' },
					{ name: 'Blog', path: '/blogs' }
				])
			]
		})
	};
};

export const prerender = true;
