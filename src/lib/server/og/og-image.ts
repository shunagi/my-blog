import { Resvg } from '@resvg/resvg-js';
import satori from 'satori';
import { OG_IMAGE_HEIGHT, OG_IMAGE_WIDTH } from '$lib/og';
import { loadGoogleFont } from '$lib/server/og/google-font';

const INK = '#12161c';
const ACCENT = '#1f6f78';
const AMBER = '#c9732a';
const FONT_FAMILY = 'Noto Sans JP';
const BRAND = 'shunagi';
const BRAND_TLD = '.dev';

type Node = { type: string; props: Record<string, unknown> };

function h(type: string, style: Record<string, unknown>, children?: unknown, props = {}): Node {
	return { type, props: { style, children, ...props } };
}

// Logo.svelte と同じシュナギくん。satori は CSS 変数を解決できないため色を埋め込む
const LOGO_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><rect width="120" height="120" rx="28" fill="${INK}"/><path d="M 86 32 C 40 20, 28 52, 60 60 S 84 100, 34 90" fill="none" stroke="${AMBER}" stroke-width="13" stroke-linecap="round"/><circle cx="84" cy="31" r="3.2" fill="${INK}"/></svg>`;
const LOGO_DATA_URI = `data:image/svg+xml;base64,${btoa(LOGO_SVG)}`;

// サイト背景のドット格子に合わせる。satori の radial-gradient や SVG の pattern は描画されないため、点を並べて描く
const DOT_SPACING = 30;
const DOT_GRID_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="${OG_IMAGE_WIDTH}" height="${OG_IMAGE_HEIGHT}">${Array.from(
	{ length: Math.ceil(OG_IMAGE_WIDTH / DOT_SPACING) * Math.ceil(OG_IMAGE_HEIGHT / DOT_SPACING) },
	(_, i) => {
		const columns = Math.ceil(OG_IMAGE_WIDTH / DOT_SPACING);
		const cx = (i % columns) * DOT_SPACING + DOT_SPACING / 2;
		const cy = Math.floor(i / columns) * DOT_SPACING + DOT_SPACING / 2;
		return `<circle cx="${cx}" cy="${cy}" r="2" fill="#dde1e6"/>`;
	}
).join('')}</svg>`;
const DOT_GRID_DATA_URI = `data:image/svg+xml;base64,${btoa(DOT_GRID_SVG)}`;

function logo(size: number): Node {
	return h('img', { width: size, height: size }, undefined, {
		src: LOGO_DATA_URI,
		width: size,
		height: size
	});
}

function brand(fontSize: number): Node {
	return h('div', { display: 'flex', fontSize, color: INK }, [
		h('span', {}, BRAND),
		h('span', { color: ACCENT }, BRAND_TLD)
	]);
}

function frame(children: Node[], justifyContent: string): Node {
	return h(
		'div',
		{
			width: OG_IMAGE_WIDTH,
			height: OG_IMAGE_HEIGHT,
			display: 'flex',
			flexDirection: 'column',
			position: 'relative',
			backgroundColor: '#fff',
			fontFamily: FONT_FAMILY,
			fontWeight: 700
		},
		[
			h('img', { position: 'absolute', top: 0, left: 0 }, undefined, {
				src: DOT_GRID_DATA_URI,
				width: OG_IMAGE_WIDTH,
				height: OG_IMAGE_HEIGHT
			}),
			h(
				'div',
				{
					// 背景の絶対配置した画像より手前に描かせる
					position: 'relative',
					display: 'flex',
					flexDirection: 'column',
					justifyContent,
					flexGrow: 1,
					paddingTop: 64,
					paddingBottom: 56,
					paddingLeft: 80,
					paddingRight: 80
				},
				children
			),
			h('div', { position: 'relative', display: 'flex', height: 16, backgroundColor: ACCENT })
		]
	);
}

function titleFontSize(title: string): number {
	const length = Array.from(title).length;
	if (length <= 20) return 68;
	if (length <= 36) return 58;
	return 50;
}

async function render(element: Node, text: string): Promise<Uint8Array<ArrayBuffer>> {
	const svg = await satori(element as never, {
		width: OG_IMAGE_WIDTH,
		height: OG_IMAGE_HEIGHT,
		fonts: [{ name: FONT_FAMILY, weight: 700, data: await loadGoogleFont(FONT_FAMILY, 700, text) }]
	});
	// Response に渡せる ArrayBuffer 裏付けの配列にそろえる
	return new Uint8Array(new Resvg(svg).render().asPng());
}

export async function renderArticleOgImage(input: {
	title: string;
	tags: string[];
}): Promise<Uint8Array<ArrayBuffer>> {
	const tagLabels = input.tags.slice(0, 4).map((tag) => `#${tag}`);

	const element = frame(
		[
			h('div', { display: 'flex', alignItems: 'center', gap: 20 }, [logo(64), brand(36)]),
			h(
				'div',
				{
					display: 'block',
					width: OG_IMAGE_WIDTH - 160,
					fontSize: titleFontSize(input.title),
					lineHeight: 1.45,
					color: INK,
					lineClamp: 3
				},
				input.title
			),
			h(
				'div',
				{ display: 'flex', gap: 20, fontSize: 28, color: ACCENT },
				tagLabels.map((label) => h('span', {}, label))
			)
		],
		'space-between'
	);

	return render(element, [BRAND, BRAND_TLD, input.title, ...tagLabels].join(''));
}

export async function renderDefaultOgImage(): Promise<Uint8Array<ArrayBuffer>> {
	const element = frame(
		[
			h('div', { display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 36 }, [
				logo(144),
				brand(104)
			])
		],
		'center'
	);

	return render(element, [BRAND, BRAND_TLD].join(''));
}
