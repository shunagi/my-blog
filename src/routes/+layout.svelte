<script lang="ts">
	import '../app.css';
	import Footer from '../components/Footer.svelte';
	import Header from '../components/Header.svelte';
	import Head from '../components/Head.svelte';
	import GridBackground from '../components/GridBackground.svelte';
	import { page } from '$app/state';
</script>

<Head seo={page.data.seo} />
<Header />
<main class="of-x-hidden px-7 py-10">
	<GridBackground />
	<div class="content m-auto mb-8">
		<slot />
	</div>
	<Footer />
</main>
