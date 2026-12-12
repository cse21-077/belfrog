<script lang="ts">
	import { resolve } from '$app/paths';
	import logo from '$lib/assets/logo.png';

	const links = [
		{ label: 'Home', href: '/' },
		{ label: 'Stay', href: '/#accommodation' },
		{ label: 'Experiences', href: '/#experiences' },
		{ label: 'Restaurant', href: '/restaurant' },
		{ label: 'Xaxaba Village', href: '/boro-xaxaba-village-experience' }
	] as const;
</script>

<header class="border-b border-stone-200 bg-white">
	<div class="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-5 px-6 py-4">
		<a href={resolve('/')} aria-label="The Bell Frog Inn home">
			<img src={logo} alt="The Bell Frog Inn" class="h-12 w-auto" />
		</a>
		<nav aria-label="Main navigation" class="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-semibold text-stone-700">
			{#each links as link (link.href)}
				<a href={resolve(link.href)} class="transition-colors hover:text-brand">{link.label}</a>
			{/each}
		</nav>
	</div>
</header>
