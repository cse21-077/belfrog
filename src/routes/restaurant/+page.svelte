<script lang="ts">
	import { resolve } from '$app/paths';
	import Footer from '$lib/components/Footer.svelte';
	import InteriorHeader from '$lib/components/InteriorHeader.svelte';

	let { data } = $props();
</script>

<svelte:head>
	<title>Restaurant on the Boro River | The Bell Frog Inn</title>
	<meta
		name="description"
		content="Enjoy wood-fired pizza, fresh local produce, breakfast, bush packs and cold drinks with Okavango River views at The Bell Frog Inn restaurant."
	/>
	<meta property="og:title" content="Restaurant on the Boro River | The Bell Frog Inn" />
	<meta
		property="og:description"
		content="Fresh, unhurried food and cold drinks overlooking the Okavango River at The Bell Frog Inn."
	/>
</svelte:head>

<InteriorHeader />
<main>
	<section class="bg-stone-50 px-6 py-16 md:py-24">
		<div class="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
			<div>
				<p class="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-accent">The Bell Frog Inn · Boro River</p>
				<h1 class="text-4xl font-bold leading-tight text-stone-900 md:text-6xl">Restaurant</h1>
				<p class="mt-5 text-xl leading-relaxed text-stone-700">
					Good food, cold drinks, and Okavango river views.
				</p>
				<p class="mt-5 leading-relaxed text-stone-600">
					At The Bell Frog Inn, we keep things simple, fresh, and unhurried. Born out of years of riverside
					vegetable farming along the Boro River, our kitchen brings homegrown ingredients straight to your
					table. No rush, no fuss, just great flavours in the heart of the Delta.
				</p>
				<a
					href={`https://wa.me/${data.settings.whatsapp}?text=${encodeURIComponent('Hello, I would like to enquire about the restaurant at The Bell Frog Inn.')}`}
					class="mt-8 inline-flex rounded-full bg-brand px-7 py-3.5 font-semibold text-white shadow transition hover:bg-brand-700"
				>
					Ask us about dining
				</a>
			</div>
			<div class="overflow-hidden rounded-3xl">
				<img
					src="/about-serve.jpg"
					alt="Fresh pizza and drinks served at The Bell Frog Inn"
					class="aspect-[4/3] h-full w-full object-cover"
				/>
			</div>
		</div>
	</section>

	<section class="px-6 py-16 md:py-24">
		<div class="mx-auto max-w-7xl">
			<div class="mb-10 max-w-3xl">
				<p class="text-sm font-semibold uppercase tracking-widest text-accent">From our kitchen and bar</p>
				<h2 class="mt-3 text-3xl font-bold text-stone-900 md:text-4xl">What’s on the menu</h2>
			</div>
			<div class="grid gap-5 md:grid-cols-2">
				<article class="rounded-3xl bg-stone-50 p-7 ring-1 ring-stone-100">
					<h3 class="text-xl font-semibold text-stone-900">Artisanal wood-fired pizzas</h3>
					<p class="mt-3 leading-relaxed text-stone-600">
						Crispy, stone-oven baked to order and topped with fresh local produce; our signature
						crowd-pleaser after a morning on the water.
					</p>
				</article>
				<article class="rounded-3xl bg-stone-50 p-7 ring-1 ring-stone-100">
					<h3 class="text-xl font-semibold text-stone-900">Hearty casual bites</h3>
					<p class="mt-3 leading-relaxed text-stone-600">
						From our local-favourite chicken and jalapeño pockets to relaxed pub-style plates, ideal for
						long, lazy afternoons.
					</p>
				</article>
				<article class="rounded-3xl bg-stone-50 p-7 ring-1 ring-stone-100">
					<h3 class="text-xl font-semibold text-stone-900">Breakfast and bush packs</h3>
					<p class="mt-3 leading-relaxed text-stone-600">
						Fuel up before your safari with a riverside breakfast, or grab a freshly packed lunch to take
						along on your boat or mokoro excursion.
					</p>
				</article>
				<article class="rounded-3xl bg-stone-50 p-7 ring-1 ring-stone-100">
					<h3 class="text-xl font-semibold text-stone-900">Ice-cold drinks</h3>
					<p class="mt-3 leading-relaxed text-stone-600">
						Pull up a seat at the bar or sink into a hammock with a cold beer, cocktail, or refreshment
						overlooking the river.
					</p>
				</article>
			</div>
			<div class="mt-10 overflow-hidden rounded-3xl">
				<video autoplay muted loop playsinline preload="metadata" class="max-h-[560px] w-full object-cover">
					<source src="/pizza.mp4" type="video/mp4" />
				</video>
			</div>
		</div>
	</section>

	<section class="bg-brand px-6 py-14 text-center text-white">
		<div class="mx-auto max-w-3xl">
			<h2 class="text-2xl font-bold md:text-3xl">Take it slow by the river</h2>
			<p class="mt-3 leading-relaxed text-white/85">
				Join us at The Bell Frog Inn for good food, a refreshing drink, and a view of the Boro River.
			</p>
			<a href={resolve('/')} class="mt-6 inline-flex rounded-full border-2 border-white px-6 py-3 font-semibold transition hover:bg-white hover:text-brand">
				Explore The Bell Frog Inn
			</a>
		</div>
	</section>
</main>
<Footer settings={data.settings} />
