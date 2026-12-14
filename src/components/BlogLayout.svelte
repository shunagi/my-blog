<script lang="ts">
	import Tag from './Tag.svelte';
	import AuthorProfile from './AuthorProfile.svelte';
	import type { Blog } from '$lib/content/blog';
	import { formatDate } from '$lib/date';

	export let blog: Blog;

	$: published = formatDate(blog.publishedAt);
	$: revised = formatDate(blog.revisedAt);
</script>

<article>
	<header>
		<h1 class="slide-enter" style="--enter-stage: 0;">
			{blog.title}
		</h1>
		<p class="slide-enter mt-5 opacity-50" style="--enter-stage: 1;">
			<time datetime={blog.publishedAt}>{published}</time>
			{#if revised !== published}
				<span class="ml-2">（更新: <time datetime={blog.revisedAt}>{revised}</time>）</span>
			{/if}
		</p>
	</header>
	<div class="slide-enter flex" style="--enter-stage: 2;">
		{#if blog.meta?.tags?.length}
			<div class="mb-2 flex flex-wrap">
				{#each blog.meta.tags as tag (tag.id)}
					<div class="mb-2 mr-2">
						<Tag tagId={tag.id}>{tag.name}</Tag>
					</div>
				{/each}
			</div>
		{/if}
	</div>
	<div>
		<slot />
	</div>
	<AuthorProfile />
</article>
