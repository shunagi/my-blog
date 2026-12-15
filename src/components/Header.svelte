<script lang="ts">
	import { resolve } from '$app/paths';
	import Logo from './Logo.svelte';
</script>

<!-- fixed にすると本文が上にずれるため、場所を保ったまま追従する sticky で固定する。
     透明なヘッダーが本文に重なってもクリックや選択を奪わないよう、リンク以外はポインタを通す -->
<header class="z-40 xl:pointer-events-none xl:sticky xl:top-0">
	<div class="pointer-events-auto absolute m-5 select-none outline-none xl:fixed">
		<a href={resolve('/')} aria-label="shunagi.dev トップへ">
			<Logo />
		</a>
	</div>
	<nav class="nav">
		<div class="spacer"></div>
		<div class="right pointer-events-auto">
			<a href={resolve('/blogs')}> Blog </a>
		</div>
	</nav>
</header>

<style>
	.nav {
		padding: 2rem;
		width: 100%;
		display: grid;
		grid-template-columns: auto max-content;
		box-sizing: border-box;
	}
	.nav > * {
		margin: auto;
	}
	.nav a {
		text-decoration: none;
		color: inherit;
		transition: opacity 0.2s ease;
		opacity: 0.6;
		user-select: none;
		outline: none;
	}
	.nav a:hover {
		opacity: 1;
		text-decoration-color: inherit;
	}
	.nav .right {
		display: grid;
		grid-gap: 1.2rem;
		grid-auto-flow: column;
	}
	.nav .right > * {
		margin: auto;
	}
</style>
