import { PUBLIC_APP_NAME, PUBLIC_APP_URL } from '$env/static/public';

export const App = {
	name: PUBLIC_APP_NAME,
	url: PUBLIC_APP_URL,
	description:
		'ソフトウェアエンジニア兼エンジニアリングマネージャーの shun のブログ。業務の実態をとらえたシステム設計や、組織が育つマネジメントについて、学んだことを書いています。',
	language: 'ja'
};

export const Author = {
	name: 'shun',
	alternateName: 'shunagi',
	jobTitle: 'Software Engineer / Engineering Manager',
	bio: 'ソフトウェアエンジニア・エンジニアリングマネージャー。技術的な正しさだけでなく業務の実態をとらえたシステムづくりと、組織が育つマネジメントに関心があります。',
	x: { handle: '@sh_unagi', url: 'https://x.com/sh_unagi' },
	github: { handle: 'shunagi', url: 'https://github.com/shunagi' }
};
