<script lang="ts">
	import Footer from '$lib/components/Footer.svelte';
	import InteriorHeader from '$lib/components/InteriorHeader.svelte';
	import xab2 from '$lib/assets/xab2.jpeg';
	import xabab1 from '$lib/assets/xabab1.jpeg';
	import xab3 from '$lib/assets/xab3.jpeg';

	let { data } = $props();
</script>

<svelte:head>
	<title>Boro–Xaxaba Village Experience | Okavango Delta | The Bell Frog Inn</title>
	<meta
		name="description"
		content="Travel from The Bell Frog Inn to Xaxaba Village on a full-day Okavango Delta adventure with wildlife, traditional songs and dances, local crafts and lunch."
	/>
	<meta
		property="og:title"
		content="Boro–Xaxaba Village Experience | Okavango Delta | The Bell Frog Inn"
	/>
	<meta
		property="og:description"
		content="A full-day journey into the Okavango Delta, its wilderness, wildlife and the welcoming community of Xaxaba Village."
	/>
</svelte:head>

<InteriorHeader />
<main>
	<section class="relative overflow-hidden bg-stone-900 px-6 py-20 text-white md:py-28">
		<div class="absolute inset-0">
			<img src={xabab1} alt="Camp on the Okavango Delta beside the river" class="h-full w-full object-cover" />
			<div class="absolute inset-0 bg-gradient-to-r from-stone-950/90 via-stone-950/65 to-stone-950/15"></div>
		</div>
		<div class="relative mx-auto max-w-7xl">
			<p class="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-white/75">A full-day Delta adventure</p>
			<h1 class="max-w-4xl text-4xl font-bold leading-tight md:text-6xl">Boro–Xaxaba Village Experience</h1>
			<p class="mt-5 max-w-2xl text-xl leading-relaxed text-white/90">Discover the heart of the Okavango Delta.</p>
			<p class="mt-7 font-semibold uppercase tracking-widest text-white/80">
				Full day <span class="px-2">·</span> Departure 06:30 <span class="px-2">·</span> Return approximately 17:30
			</p>
			<a
				href={`https://wa.me/${data.settings.whatsapp}?text=${encodeURIComponent('Hello, I would like to enquire about the Boro–Xaxaba Village Experience.')}`}
				class="mt-9 inline-flex rounded-full bg-accent px-7 py-3.5 font-semibold text-white shadow transition hover:bg-accent-700"
			>
				Enquire about this experience
			</a>
			<p class="mt-3 text-sm text-white/75">
				Rates are on request. Management must confirm pricing for the full-day and overnight experiences.
			</p>
		</div>
	</section>

	<section class="px-6 py-16 md:py-24">
		<div class="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[minmax(0,2fr)_minmax(280px,1fr)]">
			<div class="space-y-6 text-lg leading-relaxed text-stone-700">
				<p>
					Join us for an unforgettable journey into the heart of the Okavango Delta, where spectacular
					wilderness, abundant wildlife and the warmth of a traditional village community await.
				</p>
				<p>
					Our adventure begins at The Bell Frog Inn at approximately 06:30, heading deep into the Delta’s
					beautiful landscapes. After about an hour’s drive, we stop beneath a magnificent, ancient baobab
					tree to enjoy a refreshing cup of coffee or tea before continuing towards Xaxaba Village.
				</p>
				<p>
					Although not officially a game drive, the journey offers exceptional opportunities to encounter
					Botswana’s remarkable wildlife. You may well see as much, if not more, than on a traditional safari
					through Moremi’s South Gate or the Khwai region. The journey itself is very much part of the
					adventure.
				</p>
				<p>
					After approximately four hours of travelling through the wilderness, we arrive at Xaxaba, where
					the friendly local community welcomes us with traditional songs and dances, offering a wonderful
					glimpse into life and culture in the heart of the Delta.
				</p>
				<p>
					You’ll also have the opportunity to admire and purchase beautiful handwoven baskets and other
					locally made crafts. There is absolutely no obligation to buy anything, although your support is
					greatly appreciated and contributes directly to the livelihoods of the local community.
				</p>
				<p>
					Following a leisurely lunch and some time to relax and soak up the atmosphere, we set off on
					another exciting journey through the wilderness, returning to The Bell Frog Inn at approximately
					17:30.
				</p>
			</div>

			<aside class="h-fit rounded-3xl bg-white p-7 ring-1 ring-stone-200">
				<h2 class="text-2xl font-bold text-stone-900">Your day at a glance</h2>
				<dl class="mt-6 space-y-5">
					<div>
						<dt class="text-sm font-semibold uppercase tracking-wider text-accent">Departure</dt>
						<dd class="mt-1 text-stone-700">Approximately 06:30 from The Bell Frog Inn</dd>
					</div>
					<div>
						<dt class="text-sm font-semibold uppercase tracking-wider text-accent">On the way</dt>
						<dd class="mt-1 text-stone-700">Coffee or tea beneath an ancient baobab; wildlife viewing along the journey</dd>
					</div>
					<div>
						<dt class="text-sm font-semibold uppercase tracking-wider text-accent">At Xaxaba</dt>
						<dd class="mt-1 text-stone-700">A community welcome, traditional songs and dances, local crafts and a leisurely lunch</dd>
					</div>
					<div>
						<dt class="text-sm font-semibold uppercase tracking-wider text-accent">Return</dt>
						<dd class="mt-1 text-stone-700">Approximately 17:30 at The Bell Frog Inn</dd>
					</div>
				</dl>
			</aside>
		</div>
	</section>

	<section class="px-6 pb-16 md:pb-24">
		<div class="mx-auto grid max-w-7xl gap-5 md:grid-cols-2">
			<figure class="overflow-hidden rounded-3xl">
				<img
					src={xab2}
					alt="Journeying by boat towards the Xaxaba camp"
					class="aspect-[4/3] h-full w-full object-cover"
				/>
			</figure>
			<figure class="overflow-hidden rounded-3xl">
				<img
					src={xab3}
					alt="Tent camp and accommodation at Xaxaba"
					class="aspect-[4/3] h-full w-full object-cover"
				/>
			</figure>
		</div>
	</section>

	<section class="bg-white px-6 py-16 md:py-20">
		<div class="mx-auto grid max-w-7xl items-center gap-10 md:grid-cols-2">
			<div>
				<p class="text-sm font-semibold uppercase tracking-widest text-accent">Make it an overnight adventure</p>
				<h2 class="mt-3 text-3xl font-bold text-stone-900 md:text-4xl">Fancy staying a little longer?</h2>
				<p class="mt-5 leading-relaxed text-stone-700">
					For those who would like to extend their adventure, we can arrange overnight camping or multi-night
					stays, with additional activities tailored to your interests. These may include afternoon game
					drives, guided walking safaris and other unforgettable bush experiences.
				</p>
				<p class="mt-5 leading-relaxed text-stone-700">
					Whether you join us for a single day or stay a little longer, experience the Okavango Delta beyond
					the usual tourist routes—its wildlife, its landscapes and, most importantly, its people.
				</p>
				<p class="mt-5 font-semibold text-brand">The best of the Delta is right in our back garden.</p>
			</div>
			<div class="overflow-hidden rounded-3xl">
				<img
					src={xab2}
					alt="A boat journey through the Okavango Delta"
					class="aspect-[4/3] h-full w-full object-cover"
				/>
			</div>
		</div>
	</section>

	<section class="px-6 py-14 text-center">
		<div class="mx-auto max-w-3xl">
			<h2 class="text-2xl font-bold text-stone-900 md:text-3xl">Ready to explore the Delta with us?</h2>
			<p class="mt-3 text-stone-600">
				Get in touch for availability, management-confirmed pricing, and options to extend your stay.
			</p>
			<a
				href={`https://wa.me/${data.settings.whatsapp}?text=${encodeURIComponent('Hello, I would like to enquire about the Boro–Xaxaba Village Experience.')}`}
				class="mt-6 inline-flex rounded-full bg-brand px-7 py-3.5 font-semibold text-white shadow transition hover:bg-brand-700"
			>
				Contact us on WhatsApp
			</a>
		</div>
	</section>
</main>
<Footer settings={data.settings} />
