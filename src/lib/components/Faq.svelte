<script lang="ts">
	import SectionHeading from './SectionHeading.svelte';

	interface Faq {
		q: string;
		a: string;
		list?: string[];
		after?: string;
	}

	const faqs: Faq[] = [
		{
			q: 'Do you have a restaurant that serves dinner?',
			a: 'Yes, we have an on-site restaurant and bar that serves breakfast, lunch, and dinner daily. You are welcome to enjoy your meals overlooking the river, and we can also cater to special dietary requirements with a 24-hour advance notice.'
		},
		{
			q: 'Can a small car reach your facility? If not, are you willing to pick up those that want to book accommodation with you?',
			a: 'No, a small sedan cannot reach the property — a high-clearance 4x4 vehicle is required to access The Bell Frog Inn. However, we offer convenient pick-up and drop-off transfer options from Maun:',
			list: [
				'4x4 Road Transfer (3+ Nights Stay): Complimentary round-trip transfers to/from the Inn.',
				'4x4 Road Transfer (1–2 Nights Stay): P500 for a standard round-trip road transfer.',
				'Scenic Boat Transfer: P1,200 (one-way) | P2,400 (return) directly to/from the Inn dock.',
				'Helicopter Transfer (Maun – Bell Frog): $115 USD (15-min one-way) | $230 USD (15-min each way return, minimum 2 PAX).'
			],
			after: 'Please let us know your arrival details in advance so we can arrange your transfer seamlessly.'
		},
		{
			q: 'Do you have a double bed instead of two single beds?',
			a: 'Yes, our Luxury Tents are furnished with comfortable double beds. Our Standard Tents are configured with two single (twin) beds. Please feel free to select your preferred tent category when booking.'
		},
		{
			q: 'Are there private bathrooms in the rooms or a separate shared shower/toilet facility?',
			a: '',
			list: [
				'Luxury Tents: Feature private en-suite bathrooms located directly inside the tent.',
				'Standard Tents: Feature dedicated shared bathrooms/showers, located just a few steps outside the tent.'
			]
		},
		{
			q: 'Where are you located?',
			a: 'We are located along the scenic Boro River on the edge of the Okavango Delta, just outside Maun, Botswana. Please refer to our detailed directions above.'
		}
	];

	let openIndex = $state<number | null>(0);

	function toggle(i: number) {
		openIndex = openIndex === i ? null : i;
	}
</script>

<section id="faq" class="bg-white px-6 py-20 md:py-28">
	<div class="mx-auto max-w-4xl">
		<SectionHeading label="FAQ" title="Frequently Asked Questions" />

		<div class="space-y-4">
			{#each faqs as faq, i (faq.q)}
				{@const isOpen = openIndex === i}
				<div class="overflow-hidden rounded-3xl bg-stone-50 ring-1 ring-stone-100">
					<button
						type="button"
						onclick={() => toggle(i)}
						aria-expanded={isOpen}
						class="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition hover:bg-stone-100/60 md:px-8"
					>
						<h3 class="font-semibold text-stone-900">{faq.q}</h3>
						<svg
							class="h-6 w-6 shrink-0 text-brand transition-transform duration-300 {isOpen ? 'rotate-180' : ''}"
							fill="none"
							stroke="currentColor"
							stroke-width="2"
							viewBox="0 0 24 24"
						>
							<path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" />
						</svg>
					</button>

					{#if isOpen}
						<div class="border-t border-stone-200/60 px-6 py-5 md:px-8">
							{#if faq.a}
								<p class="leading-relaxed text-stone-600">{faq.a}</p>
							{/if}
							{#if faq.list}
								<ul class="mt-2 space-y-2 {faq.a ? '' : 'mt-0'}">
									{#each faq.list as item (item)}
										<li class="flex items-start gap-3 text-stone-600">
											<span class="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"></span>
											<span class="leading-relaxed">{item}</span>
										</li>
									{/each}
								</ul>
							{/if}
							{#if faq.after}
								<p class="mt-3 leading-relaxed text-stone-600">{faq.after}</p>
							{/if}
						</div>
					{/if}
				</div>
			{/each}
		</div>

		<p class="mt-8 text-center text-sm text-stone-500">
			Still have a question? <a href="#directions" class="font-semibold text-brand underline hover:text-brand-700">See how to find us</a> or WhatsApp us — we're happy to help.
		</p>
	</div>
</section>
