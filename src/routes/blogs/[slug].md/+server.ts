import type { RequestHandler } from './$types';
import { findBy } from '$lib/server/content/blog-repository';
import { blogUrl, buildBlogMarkdown } from '$lib/server/content/markdown-document';

// プリレンダーすると静的ファイルとして配信され、下の Link ヘッダーが付かなくなるため関数で返す
export const prerender = false;

export const GET: RequestHandler = async ({ params, setHeaders }) => {
	const blog = await findBy(params.slug);

	setHeaders({
		'Content-Type': 'text/markdown; charset=utf-8',
		// HTML 版と重複コンテンツ扱いされないよう、検索エンジンには HTML 版を正規 URL として伝える
		Link: `<${blogUrl(blog)}>; rel="canonical"`,
		'Cache-Control': 'public, max-age=0, s-maxage=3600, stale-while-revalidate=86400'
	});

	return new Response(buildBlogMarkdown(blog));
};
