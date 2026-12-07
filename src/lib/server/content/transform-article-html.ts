import { highlightCodeBlocksInHtml } from '$lib/server/content/highlight-code-blocks';
import { linkFootnotesInHtml } from '$lib/server/content/link-footnotes';
import { sanitizeArticleHtml } from '$lib/server/content/sanitize-article-html';

export async function transformArticleHtml(rawHtml: string): Promise<string> {
	const sanitizedHtml = linkFootnotesInHtml(sanitizeArticleHtml(rawHtml));
	return await highlightCodeBlocksInHtml(sanitizedHtml);
}
