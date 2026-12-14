/// <reference types="vgpu/client" />
import type { Seo } from '$lib/seo';

// See https://kit.svelte.dev/docs/types#app
// for information about these interfaces
declare global {
	namespace App {
		// interface Error {}
		// interface Locals {}
		interface PageData {
			seo: Seo;
		}
		// interface PageState {}
		// interface Platform {}
	}
}

export {};
