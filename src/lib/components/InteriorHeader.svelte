<script lang="ts">
	import { resolve } from '$app/paths';
	import logo from '$lib/assets/logo.png';

	const links = [
		{ label: 'Home', href: '/' },
		{ label: 'Stay', href: '/#accommodation' },
		{ label: 'Experiences', href: '/#experiences' },
		{ label: 'Restaurant', href: '/restaurant' },
		{ label: 'Contact', href: '/#contact' }
	] as const;
</script>

<header class="border-b border-stone-200 bg-white">
	<div class="mx-auto grid max-w-7xl grid-cols-[1fr_auto] items-center gap-5 px-6 py-4 lg:grid-cols-[1fr_auto_1fr]">
		<a href={resolve('/')} aria-label="The Bell Frog Inn home" class="justify-self-start">
			<img src={logo} alt="The Bell Frog Inn" class="h-12 w-auto" />
		</a>
		<nav aria-label="Main navigation" class="hidden items-center justify-self-center gap-x-5 text-sm font-semibold text-stone-700 lg:flex">
			{#each links as link (link.href)}
				<a href={resolve(link.href)} class="transition-colors hover:text-brand">{link.label}</a>
			{/each}
		</nav>
		<details class="relative justify-self-end lg:hidden">
			<summary class="cursor-pointer list-none rounded-lg p-2 text-stone-800" aria-label="Open menu">
				<svg class="h-7 w-7" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
					<path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16" />
				</svg>
			</summary>
			<nav aria-label="Mobile navigation" class="absolute right-0 mt-3 flex w-56 flex-col gap-3 rounded-2xl bg-white p-4 text-sm font-semibold text-stone-700 shadow-xl ring-1 ring-stone-100">
				{#each links as link (link.href)}
					<a href={resolve(link.href)} class="rounded-lg px-3 py-2 hover:bg-stone-50 hover:text-brand">{link.label}</a>
				{/each}
			</nav>
		</details>
	</div>
</header>
