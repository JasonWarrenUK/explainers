<script lang="ts" module>
	/** localStorage key for Reach's light/dark choice. */
	export const THEME_KEY = "reach-theme";

	/** Run before paint on a full load, from Reach.svelte's <svelte:head>. */
	export const THEME_PREPAINT = `<script>(function(){try{var m=localStorage.getItem(${JSON.stringify(THEME_KEY)});if(m==='light'||m==='dark')document.documentElement.setAttribute('data-theme',m)}catch(e){}})()<\/script>`;
</script>

<script lang="ts">
	import { onMount } from "svelte";

	// Same contract as artefact-conventions.md's standalone toggle: "system"
	// is the absence of data-theme, persisted to localStorage. On a full page
	// load the pre-paint apply runs from Reach.svelte's head (THEME_PREPAINT)
	// to avoid a flash of the wrong theme; on a client-side arrival the mount
	// effect below applies it.
	//
	// Ported into the explainers, which share an origin (and localStorage)
	// with the rest of jason-warren, so the key is Reach's own. Leaving Reach
	// takes data-theme off <html> again; its tokens are scoped to
	// :has(.reach) anyway, so this is tidiness rather than a fix.
	const KEY = THEME_KEY;

	type Mode = "light" | "system" | "dark";

	function read(): Mode {
		try {
			const v = localStorage.getItem(KEY);
			return v === "light" || v === "dark" ? v : "system";
		} catch {
			return "system";
		}
	}

	function write(mode: Mode): void {
		try {
			localStorage.setItem(KEY, mode);
		} catch {
			// private window, blocked storage, preview capture: ignore
		}
	}

	function apply(mode: Mode): void {
		const root = document.documentElement;
		if (mode === "system") root.removeAttribute("data-theme");
		else root.setAttribute("data-theme", mode);
	}

	// Starts at "system" to match SSR (localStorage doesn't exist there);
	// corrected on mount so aria-pressed reflects the real stored choice.
	let mode: Mode = $state("system");

	onMount(() => {
		mode = read();
		apply(mode);
		return () => document.documentElement.removeAttribute("data-theme");
	});

	function set(next: Mode): void {
		mode = next;
		write(next);
		apply(next);
	}
</script>

<div class="theme-toggle" role="group" aria-label="Colour theme">
	<button type="button" aria-pressed={mode === "light"} onclick={() => set("light")}>☀</button>
	<button type="button" aria-pressed={mode === "system"} onclick={() => set("system")}>◐</button>
	<button type="button" aria-pressed={mode === "dark"} onclick={() => set("dark")}>☾</button>
</div>

<style>
	.theme-toggle {
		display: flex;
		gap: 2px;
		margin-left: auto;
		background: color-mix(in srgb, var(--reach-ground) 86%, transparent);
		border: 1px solid var(--reach-rule);
		padding: 3px;
	}
	.theme-toggle button {
		font-family: var(--reach-sans);
		font-size: 0.95rem;
		background: transparent;
		color: var(--reach-bone);
		border: 0;
		padding: 0.3rem 0.55rem;
		min-height: 32px;
		cursor: pointer;
	}
	.theme-toggle button:hover {
		background: color-mix(in srgb, var(--reach-bone) 8%, transparent);
	}
	/* Cream on the held red in both schemes (reach.css, --reach-red-solid). */
	.theme-toggle button[aria-pressed="true"] {
		background: var(--reach-red-solid);
		color: var(--reach-on-dark);
	}
	.theme-toggle button:focus-visible {
		outline: 2px solid var(--reach-ochre);
		outline-offset: 2px;
	}
	@media print {
		.theme-toggle {
			display: none;
		}
	}
</style>
