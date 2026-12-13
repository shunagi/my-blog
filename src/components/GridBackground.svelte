<script lang="ts">
	import { onMount } from 'svelte';

	let canvas: HTMLCanvasElement;
	// WebGPU が使えないブラウザでも格子を出すため、描画が始まるまでは CSS の格子線を残す
	let animated = false;

	onMount(() => {
		let stop: (() => void) | undefined;
		let disposed = false;
		import('$lib/dotGrid/dotGrid')
			.then(({ renderDotGrid }) => renderDotGrid(canvas))
			.then((dispose) => {
				// 初期化を待つ間にページを離れていたら、ここで止めないと描画が残り続ける
				if (disposed) return dispose();
				stop = dispose;
				animated = true;
			})
			.catch(() => {});
		return () => {
			disposed = true;
			stop?.();
		};
	});
</script>

<div class="grid-bg" class:animated aria-hidden="true">
	<canvas bind:this={canvas} class="pointer-events-none size-full"></canvas>
</div>

<style>
	.grid-bg {
		position: fixed;
		top: 0;
		left: 0;
		width: 100%;
		height: 100%;
		z-index: -1;
		pointer-events: none;
		background-image:
			linear-gradient(to right, #8882 1px, transparent 1px),
			linear-gradient(to bottom, #8882 1px, transparent 1px);
		background-size: 60px 60px;
	}

	.grid-bg.animated {
		background-image: none;
	}
</style>
