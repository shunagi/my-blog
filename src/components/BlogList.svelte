<script lang="ts">
	import type { Blog } from '$lib/content/blog';
	import BlogCard from './BlogCard.svelte';

	export let blogs: Blog[];

	// 全件表示すると末尾の記事の表示が数秒遅れるため、登場の段階に上限を設ける
	const MAX_ENTER_STAGE = 10;
</script>

<ul>
	<div
		class="slide-enter pointer-events-none relative h-20 select-none"
		style="--enter-stage: 0;"
	></div>
	{#each blogs as blog, idx (blog.id)}
		<div class="slide-enter" style={`--enter-stage: ${Math.min(idx + 1, MAX_ENTER_STAGE)};`}>
			<BlogCard content={blog} />
		</div>
	{/each}
</ul>
