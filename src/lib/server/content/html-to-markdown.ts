import TurndownService from 'turndown';
import { gfm } from 'turndown-plugin-gfm';
import { linkFootnotesInHtml } from '$lib/server/content/link-footnotes';
import { sanitizeArticleHtml } from '$lib/server/content/sanitize-article-html';

const turndown = new TurndownService({
	headingStyle: 'atx',
	codeBlockStyle: 'fenced',
	bulletListMarker: '-',
	emDelimiter: '*'
});
turndown.use(gfm);

// 既定ではリスト記号の後に空白が 3 つ入り、トークンの無駄になるため 1 つにそろえる
turndown.addRule('compactListItem', {
	filter: 'li',
	replacement(content, node, options) {
		const parent = node.parentNode as HTMLElement | null;
		let prefix = `${options.bulletListMarker} `;
		if (parent?.nodeName === 'OL') {
			const start = Number(parent.getAttribute('start') ?? 1);
			prefix = `${start + Array.prototype.indexOf.call(parent.children, node)}. `;
		}
		const body = content
			.replace(/^\n+/, '')
			.replace(/\n+$/, '\n')
			.replace(/\n/gm, `\n${' '.repeat(prefix.length)}`);
		return prefix + body + (node.nextSibling && !/\n$/.test(body) ? '\n' : '');
	}
});

// 埋め込みカードはテキストを持たない a 要素になり "[](url)" と出力されてしまうため、URL を残す
turndown.addRule('bareLink', {
	filter: (node) =>
		node.nodeName === 'A' &&
		!!node.getAttribute('href') &&
		!node.textContent?.trim() &&
		!node.querySelector('img'),
	replacement: (_content, node) => `<${(node as HTMLElement).getAttribute('href')}>`
});

export function articleHtmlToMarkdown(rawHtml: string): string {
	return turndown.turndown(linkFootnotesInHtml(sanitizeArticleHtml(rawHtml))).trim();
}
