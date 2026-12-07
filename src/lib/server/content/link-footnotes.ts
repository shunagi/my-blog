import * as cheerio from 'cheerio';

const FOOTNOTE_HREF = /^#fn-(\d+)$/;
const FOOTNOTE_BACKREF_HREF = /^#fnref-(\d+)$/;

/**
 * microCMS のリッチエディタは li / a の id を保存しないため、
 * 手書きの脚注リンク（#fn-N / #fnref-N）の飛び先に id を補う。
 * 飛び先が無いアンカーは SvelteKit のプリレンダーでエラーになる。
 */
export function linkFootnotesInHtml(html: string): string {
	if (!html.includes('#fn')) {
		return html;
	}

	const $ = cheerio.load(html, null, false);
	const existingIds = new Set(
		$('[id]')
			.map((_, el) => $(el).attr('id'))
			.get()
	);

	const assignId = (element: ReturnType<typeof $>, id: string) => {
		if (existingIds.has(id) || element.length === 0 || element.attr('id')) {
			return;
		}
		element.attr('id', id);
		existingIds.add(id);
	};

	$('a[href^="#fn-"]').each((_, el) => {
		const match = FOOTNOTE_HREF.exec($(el).attr('href') ?? '');
		if (match) {
			assignId($(el), `fnref-${match[1]}`);
		}
	});

	$('a[href^="#fnref-"]').each((_, el) => {
		const match = FOOTNOTE_BACKREF_HREF.exec($(el).attr('href') ?? '');
		if (match) {
			assignId($(el).closest('li'), `fn-${match[1]}`);
		}
	});

	return $.html();
}
