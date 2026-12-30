<script lang="ts">
	import { onMount } from 'svelte';
	import { resolve } from '$app/paths';
	import type { SiteSettings } from '$lib/cms';
	import logo from '$lib/assets/logo.png';

	let { settings }: { settings: SiteSettings } = $props();

	let mobileMenuOpen = $state(false);
	let scrolled = $state(false);
	let activeSlide = $state(0);

	const slides = [
		{ src: '/hero-garden.jpg', alt: 'Garden, pool and riverside lawn at The Bell Frog Inn' },
		{ src: '/hero-bar.jpg', alt: 'Guests enjoying drinks at the bar' },
		{ src: '/hero-dining.jpg', alt: 'Guests dining under the trees' }
	] as const;

	const navLinks = [
		{ label: 'Stay', href: '/#accommodation' },
		{ label: 'Experiences', href: '/#experiences' },
		{ label: 'Restaurant', href: '/restaurant' },
		{ label: 'About', href: '/#about' },
		{ label: 'Contact', href: '/#contact' }
	] as const;

	function toggleMenu() {
		mobileMenuOpen = !mobileMenuOpen;
	}

	function handleScroll() {
		scrolled = window.scrollY > 50;
	}

	onMount(() => {
		handleScroll();
		window.addEventListener('scroll', handleScroll, { passive: true });

		const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		const timer = reduceMotion
			? null
			: setInterval(() => {
					activeSlide = (activeSlide + 1) % slides.length;
				}, 6000);

		return () => {
			window.removeEventListener('scroll', handleScroll);
			if (timer) clearInterval(timer);
		};
	});
</script>

<section id="top" class="relative h-screen min-h-[600px] w-full overflow-hidden">
	{#each slides as slide, i (slide.src)}
		<img
			src={slide.src}
			alt={slide.alt}
			class="absolute inset-0 h-full w-full object-cover transition-opacity duration-[1600ms] ease-in-out {i ===
			activeSlide
				? 'opacity-100'
				: 'opacity-0'}"
		/>
	{/each}
	<div class="absolute inset-0 bg-gradient-to-b from-black/50 via-black/20 to-black/50"></div>

	<header
		class="fixed z-50 transition-all duration-300 {scrolled
			? 'left-1/2 top-3 w-max max-w-[calc(100%-1.5rem)] -translate-x-1/2 rounded-full border border-white/70 bg-white/95 shadow-lg shadow-stone-900/10 backdrop-blur'
			: 'inset-x-0 top-0 bg-transparent'}"
	>
		<div class="mx-auto grid max-w-7xl grid-cols-[1fr_auto] items-center px-5 py-3 lg:grid-cols-[1fr_auto_1fr] lg:gap-6 lg:px-6">
			<a href={resolve('/#top')} class="flex items-center justify-self-start">
				<img
					src={logo}
					alt="The Bell Frog Inn"
					class="h-11 md:h-14 w-auto max-w-[180px] object-contain drop-shadow transition duration-300 {scrolled ? '' : 'brightness-0 invert'}"
				/>
			</a>

			<nav class="hidden items-center justify-self-center gap-6 text-sm font-semibold lg:flex {scrolled ? 'text-stone-800' : 'text-white'}">
				{#each navLinks as link (link.href)}
					<a href={resolve(link.href)} class="transition-colors hover:text-brand">{link.label}</a>
				{/each}
			</nav>

			<div class="hidden items-center justify-self-end gap-3 lg:flex">
				<a
					href={settings.airbnbUrl}
					target="_blank"
					rel="external noopener noreferrer"
					class="rounded-full bg-accent px-5 py-2.5 text-white shadow transition hover:bg-accent-700"
				>
					Book Now
				</a>
				<a
					href={settings.bookingcomUrl}
					target="_blank"
					rel="external noopener noreferrer"
					class="rounded-full border-2 px-5 py-2.5 shadow transition {scrolled
						? 'border-brand text-brand hover:bg-brand hover:text-white'
						: 'border-white text-white hover:bg-white hover:text-stone-900'}"
				>
					Booking.com
				</a>
			</div>

			<button
				type="button"
				class="justify-self-end rounded-lg p-2 transition lg:hidden {scrolled ? 'text-stone-800 hover:bg-stone-100' : 'text-white hover:bg-white/10'}"
				aria-label="Open menu"
				aria-expanded={mobileMenuOpen}
				onclick={toggleMenu}
			>
				<svg
					class="h-7 w-7"
					fill="none"
					stroke="currentColor"
					stroke-width="2"
					viewBox="0 0 24 24"
				>
					<path
						stroke-linecap="round"
						stroke-linejoin="round"
						d="M4 6h16M4 12h16M4 18h16"
					/>
				</svg>
			</button>
		</div>

		{#if mobileMenuOpen}
			<div
				class="absolute inset-x-0 top-full border-t border-white/10 bg-black/90 px-6 pb-6 pt-4 backdrop-blur lg:hidden"
			>
				<nav class="flex flex-col gap-4 text-base font-medium text-white">
					{#each navLinks as link (link.href)}
						<a
							href={resolve(link.href)}
							class="hover:text-brand"
							onclick={() => (mobileMenuOpen = false)}
						>
							{link.label}
						</a>
					{/each}
					<div class="mt-2 flex flex-col gap-3">
						<a
							href={settings.airbnbUrl}
							target="_blank"
							rel="external noopener noreferrer"
							class="rounded-full bg-accent px-5 py-3 text-center font-semibold hover:bg-accent-700"
						>
							Book Now
						</a>
						<a
							href={settings.bookingcomUrl}
							target="_blank"
							rel="external noopener noreferrer"
							class="rounded-full border-2 border-white px-5 py-3 text-center font-semibold hover:bg-white hover:text-stone-900"
						>
							Book via Booking.com
						</a>
					</div>
				</nav>
			</div>
		{/if}
	</header>

	<div class="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center text-white">
		<p class="mb-3 text-xs font-medium uppercase tracking-[0.25em] text-white/70">
			The Bell Frog Inn
		</p>
		<h1 class="mb-6 text-3xl font-bold tracking-tight md:text-5xl lg:text-6xl">
			{settings.heroTitle}
		</h1>
		<p class="mb-10 max-w-xl text-lg font-light leading-relaxed text-white/90 md:text-xl">
			{settings.heroSubtitle}
		</p>
		<div class="flex flex-wrap justify-center gap-4">
			<a
				href={settings.airbnbUrl}
				target="_blank"
				rel="external noopener noreferrer"
				class="rounded-full bg-accent px-8 py-3.5 text-base font-semibold shadow-lg transition hover:bg-accent-700"
			>
				Book Your Stay
			</a>
			<a
				href="#rates"
				class="rounded-full border-2 border-white px-8 py-3.5 text-base font-semibold transition hover:bg-white hover:text-stone-900"
			>
				See 2027 Rates
			</a>
		</div>
	</div>

	<a
		href="#accommodation"
		class="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-white/70 animate-bounce"
		aria-label="Scroll down"
	>
		<svg
			class="h-8 w-8"
			fill="none"
			stroke="currentColor"
			stroke-width="2"
			viewBox="0 0 24 24"
		>
			<path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" />
		</svg>
	</a>
</section>
