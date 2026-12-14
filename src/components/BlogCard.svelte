<script lang="ts">
	import { onMount } from 'svelte';
	import { resolve } from '$app/paths';
	import type { Blog } from '$lib/content/blog';
	import { formatDate, formatRelative } from '$lib/date';

	export let content: Blog;

	// 一覧はプリレンダーされるため、相対表記をビルド時に決めると古いまま配信される。
	// HTML（クローラーが読む側）には絶対日付を出し、ブラウザで表示するときだけ相対表記に置き換える
	let dateLabel = formatDate(content.publishedAt);
	onMount(() => {
		dateLabel = formatRelative(content.publishedAt);
	});
</script>

<div>
	<a class="item block" href={resolve('/blogs/[slug]', { slug: content.id })}>
		<li class="flex flex-col gap-2">
			<span class="text-lg">
				{content.title}
			</span>
			<time
				class="text-sm opacity-50"
				datetime={content.publishedAt}
				title={formatDate(content.publishedAt)}
			>
				{dateLabel}
			</time>
		</li>
	</a>
</div>
