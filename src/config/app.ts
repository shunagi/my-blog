import { PUBLIC_APP_NAME, PUBLIC_APP_URL } from '$env/static/public';

export const App = {
	name: PUBLIC_APP_NAME,
	url: PUBLIC_APP_URL,
	description:
		'京都で働くソフトウェアエンジニアです。バックエンドを中心に備忘録がメインのブログです。',
	language: 'ja'
};

export const Author = {
	name: 'Shun',
	alternateName: 'shunagi',
	jobTitle: 'Software Engineer / Engineering Manager',
	bio: 'ソフトウェアエンジニア・エンジニアリングマネージャー。技術的な正しさだけでなく業務の実態をとらえたシステムづくりと、組織が育つマネジメントに関心があります。',
	x: { handle: '@sh_unagi', url: 'https://x.com/sh_unagi' },
	github: { handle: 'shunagi', url: 'https://github.com/shunagi' }
};
