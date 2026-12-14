import type { RequestHandler } from './$types';
import { renderDefaultOgImage } from '$lib/server/og/og-image';

export const prerender = true;

export const GET: RequestHandler = async () => {
	return new Response(await renderDefaultOgImage(), { headers: { 'Content-Type': 'image/png' } });
};
