import { clock, draw, frameLoop, init, surface } from 'vgpu';

import shader from './dotGrid.wgsl';

// WebGPU が使えないときに残す CSS の格子線と間隔を揃え、環境で見た目が変わらないようにする
export const CELL = 60;
const STEP = 6;
// draw() のインスタンス数は作成時に固定されるため、画面サイズに追従させず想定最大サイズぶん確保する
const MAX_EXTENT = 4096;

const LINES_PER_AXIS = Math.ceil(MAX_EXTENT / CELL) + 1;
const POINTS_PER_LINE = Math.ceil(MAX_EXTENT / STEP) + 1;
const DROPS = 4;

export async function renderDotGrid(canvas: HTMLCanvasElement): Promise<() => void> {
	const gpu = await init();
	const output = surface(gpu, canvas, { dpr: [1, 2], clearColor: [0, 0, 0, 0] });

	const grid = draw(gpu, {
		shader,
		vertices: 6,
		instances: LINES_PER_AXIS * POINTS_PER_LINE * 2,
		blend: {
			color: { src: 'one', dst: 'one-minus-src-alpha' },
			alpha: { src: 'one', dst: 'one-minus-src-alpha' }
		}
	});

	await grid.compile(output);

	const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	const time = clock(gpu);

	type Drop = [number, number, number, number];
	// 空きの枠に特別な印を設けず、遠い過去に落ちて静まった水滴として扱う
	const drops: Drop[] = Array.from({ length: DROPS }, (): Drop => [0, 0, -1000, 0]);
	let nextDrop = 0;
	const onPointerDown = (event: PointerEvent) => {
		drops[nextDrop] = [event.clientX, event.clientY, time.time, 0];
		nextDrop = (nextDrop + 1) % DROPS;
	};
	// canvas は本文のクリックを妨げないよう pointer-events: none にしているため、window で拾う
	window.addEventListener('pointerdown', onPointerDown, { passive: true });

	frameLoop(gpu, (frame) => {
		grid.set({
			params: {
				// レイアウト前に 0 が来ると、シェーダーでの割り算が壊れる
				viewport: [canvas.clientWidth || 1, canvas.clientHeight || 1],
				// reduced motion では時間を止める。クリックの時刻は進むため波紋も起きない
				time: reducedMotion ? 0 : time.time,
				cell: CELL,
				step: STEP,
				linesPerAxis: LINES_PER_AXIS,
				pointsPerLine: POINTS_PER_LINE,
				_pad: 0,
				drop0: drops[0],
				drop1: drops[1],
				drop2: drops[2],
				drop3: drops[3]
			}
		});
		frame.pass(output, grid);
	});

	return () => {
		window.removeEventListener('pointerdown', onPointerDown);
		gpu.dispose();
	};
}
