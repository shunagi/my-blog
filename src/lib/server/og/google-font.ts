const cache = new Map<string, Promise<ArrayBuffer>>();

// フォント一式（数 MB）をリポジトリに置かず、画像に出る文字だけのサブセットをビルド時に取得する
export function loadGoogleFont(family: string, weight: number, text: string): Promise<ArrayBuffer> {
	const chars = [...new Set(text)].join('');
	const key = `${family}:${weight}:${chars}`;
	let font = cache.get(key);
	if (!font) {
		font = fetchFont(family, weight, chars);
		cache.set(key, font);
	}
	return font;
}

async function fetchFont(family: string, weight: number, text: string): Promise<ArrayBuffer> {
	const params = new URLSearchParams({ family: `${family}:wght@${weight}`, text });
	const css = await (await fetch(`https://fonts.googleapis.com/css2?${params}`)).text();
	const url = css.match(/src: url\((.+?)\) format\('(?:truetype|opentype)'\)/)?.[1];
	if (!url) {
		throw new Error(`フォント ${family} (${weight}) を取得できませんでした`);
	}
	return await (await fetch(url)).arrayBuffer();
}
