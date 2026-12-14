<script lang="ts">
	import { page } from '$app/state';
	import { App, Author } from '$config/app';
	import type { Seo } from '$lib/seo';
	import { serializeJsonLd } from '$lib/structured-data';
	import { OG_IMAGE_HEIGHT, OG_IMAGE_WIDTH } from '$lib/og';

	export let seo: Seo;

	$: jsonLdScript =
		`<script type="application/ld+json">${serializeJsonLd(seo.jsonLd)}</` + `script>`;
</script>

<svelte:head>
	<title>{seo.pageTitle}</title>
	<meta name="description" content={seo.description} />
	<link rel="canonical" href={new URL(page.url.pathname, App.url).toString()} />
	<link
		rel="alternate"
		type="application/rss+xml"
		title={App.name}
		href={new URL('/feed.xml', App.url).toString()}
	/>
	{#each seo.alternates as alternate (alternate.href)}
		<link rel="alternate" type={alternate.type} href={alternate.href} title={alternate.title} />
	{/each}
	<meta property="og:locale" content="ja_JP" />
	<meta property="og:site_name" content={App.name} />
	<meta property="og:type" content={seo.ogType} />
	<meta property="og:title" content={seo.pageTitle} />
	<meta property="og:url" content={new URL(page.url.pathname, App.url).toString()} />
	<meta property="og:description" content={seo.description} />
	<meta property="og:image" content={seo.ogImage} />
	<meta property="og:image:width" content={String(OG_IMAGE_WIDTH)} />
	<meta property="og:image:height" content={String(OG_IMAGE_HEIGHT)} />
	<meta property="og:image:alt" content={seo.pageTitle} />
	{#if seo.article}
		<meta property="article:published_time" content={seo.article.publishedTime} />
		<meta property="article:modified_time" content={seo.article.modifiedTime} />
		<meta property="article:author" content={Author.x.url} />
		{#each seo.article.tags as tag (tag)}
			<meta property="article:tag" content={tag} />
		{/each}
	{/if}
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:site" content={Author.x.handle} />
	<meta name="twitter:creator" content={Author.x.handle} />
	<!-- eslint-disable-next-line svelte/no-at-html-tags -- serializeJsonLd で < をエスケープ済み -->
	{@html jsonLdScript}
</svelte:head>
