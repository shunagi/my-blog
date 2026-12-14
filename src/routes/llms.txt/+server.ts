import type { RequestHandler } from './$types';
import { listAll } from '$lib/server/content/blog-repository';
import { buildLlmsTxt } from '$lib/server/content/markdown-document';

export const prerender = true;

export const GET: RequestHandler = async () => {
	// fields に meta.tags を指定すると参照先が空オブジェクトで返るため meta ごと取得する
	const blogs = await listAll({ fields: 'id,title,content,meta' });

	return new Response(buildLlmsTxt(blogs), {
		headers: { 'Content-Type': 'text/plain; charset=utf-8' }
	});
};
