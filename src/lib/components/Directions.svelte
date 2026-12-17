<script lang="ts">
	import SectionHeading from './SectionHeading.svelte';
	import type { SiteSettings } from '$lib/cms';

	let { settings }: { settings: SiteSettings } = $props();

	const steps = [
		'Set your Google Maps navigation from your destination to Boro Prison Road.',
		'Once you reach Boro Prison Road, turn left and continue driving along that track towards the Boro area.',
		'Keep an eye out for our “Bell Frog Inn” directional signs along the way, which will lead you straight to our entrance.'
	];
</script>

<section id="directions" class="relative isolate overflow-hidden px-6 py-20 md:py-28">
	<div class="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
		<iframe
			title="Map of the Boro River area in the Okavango Delta"
			src="https://maps.google.com/maps?q=Boro%20River%2C%20Okavango%20Delta%2C%20Botswana&z=10&output=embed"
			class="absolute inset-0 h-full w-full border-0 opacity-30 grayscale"
			loading="lazy"
			tabindex="-1"
		></iframe>
		<div class="absolute inset-0 bg-white/75"></div>
	</div>
	<div class="mx-auto max-w-7xl">
		<SectionHeading label="Directions" title="How to Get to The Bell Frog" />

		<div class="grid gap-8 lg:grid-cols-2">
			<div class="rounded-3xl bg-white p-8 ring-1 ring-stone-100 md:p-10">
				<ol class="space-y-6">
					{#each steps as step, i (step)}
						<li class="flex items-start gap-4">
							<span
								class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand text-sm font-bold text-white"
							>
								{i + 1}
							</span>
							<p class="pt-1.5 leading-relaxed text-stone-700">{step}</p>
						</li>
					{/each}
				</ol>
				<p class="mt-8 rounded-2xl bg-white px-5 py-4 text-sm leading-relaxed text-stone-600 ring-1 ring-stone-200">
					<strong class="text-stone-900">Note:</strong> We recommend a 4x4 or high-clearance vehicle
					for the local sandy tracks.
				</p>
			</div>

			<div class="flex flex-col gap-6">
				<div class="rounded-3xl bg-accent-700/10 p-8 ring-1 ring-accent-700/20 md:p-10">
					<h3 class="mb-3 text-lg font-semibold text-stone-900">Important — read before you drive</h3>
					<p class="leading-relaxed text-stone-700">
						Please <strong>do not set Google Maps directly to Bell Frog Inn</strong> for driving
						directions. Google Maps currently has a glitch where it doesn't recognize our direct
						access track from Maun, so searching for our Inn directly routes you on a massive
						6-hour detour around the region.
					</p>
					<p class="mt-4 leading-relaxed text-stone-700">
						In reality, the drive from Maun City Centre to Bell Frog Inn takes only about
						<strong>40 minutes</strong>.
					</p>
				</div>

				<div class="rounded-3xl bg-brand p-8 text-white md:p-10">
					<h3 class="mb-2 text-lg font-semibold">Lost or need live assistance?</h3>
					<p class="leading-relaxed text-white/90">
						Give us a call or WhatsApp
						<a href="https://wa.me/{settings.whatsapp}" class="font-semibold underline hover:text-white">
							+267 75 116 886
						</a>
						and we'll guide you straight in!
					</p>
				</div>
			</div>
		</div>
	</div>
</section>
