<script lang="ts">
	import { resolve } from '$app/paths';
	import { Author } from '$config/app';
	import Logo from './Logo.svelte';
</script>

<aside class="author mt-16 flex gap-4 rounded-lg p-5" aria-label="この記事を書いた人">
	<div class="shrink-0">
		<Logo />
	</div>
	<div class="flex flex-col gap-2">
		<p class="m-0 text-sm opacity-60">この記事を書いた人</p>
		<p class="m-0">
			<a class="name" href={resolve('/')}>{Author.name}</a>
			<span class="text-sm opacity-60">（{Author.alternateName}）</span>
		</p>
		<p class="m-0 text-sm">{Author.bio}</p>
		<p class="m-0 flex gap-4 text-sm">
			<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- 外部サイトへのリンク -->
			<a href={Author.x.url} rel="me noopener" target="_blank">X {Author.x.handle}</a>
			<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- 外部サイトへのリンク -->
			<a href={Author.github.url} rel="me noopener" target="_blank">
				GitHub {Author.github.handle}
			</a>
		</p>
	</div>
</aside>

<style>
	.author {
		border: 1px solid #8883;
	}

	.name {
		color: var(--c-ink);
		font-weight: 500;
	}
</style>
