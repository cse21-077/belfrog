<script lang="ts">
	import SectionHeading from './SectionHeading.svelte';
	import {
		CURRENCIES,
		CURRENCY_META,
		formatMoney,
		formatRatePrice,
		type Currency,
		type Rate,
		type RateCategory,
		type SiteSettings
	} from '$lib/cms';

	let { rates, settings }: { rates: Rate[]; settings: SiteSettings } = $props();

	let currency = $state<Currency>('BWP');

	const fx = $derived({ usd: settings.fxUsd, eur: settings.fxEur });

	const CATEGORY_META: Record<RateCategory, { title: string; blurb: string }> = {
		GLAMPING: { title: 'Tented Accommodation', blurb: 'Per night · includes daily breakfast' },
		EXCURSION: { title: 'Delta Excursions', blurb: 'Mokoro, overnight camps & Xaxaba Village' },
		BOAT: { title: 'Boat Cruises', blurb: 'Motorboat trips into the Delta' },
		TRANSFER: { title: 'Road & Boat Transfers', blurb: 'Between Maun and The Bell Frog' },
		HELICOPTER: { title: 'Helicopter Horizons Flights', blurb: '2026 USD reference rates · 2027 tariff pending' }
	};

	const categoryOrder: RateCategory[] = ['GLAMPING', 'EXCURSION', 'BOAT', 'TRANSFER', 'HELICOPTER'];

	const byCategory = $derived(
		categoryOrder
			.map((category) => ({
				category,
				items: rates.filter((r) => r.category === category)
			}))
			.filter((group) => group.items.length > 0)
	);

	function priceText(price: { amount: number | null; currency: Currency }, category: RateCategory): string {
		// Helicopter Horizons packages are always quoted (and shown) in USD.
		if (category === 'HELICOPTER') return formatMoney(price.amount, price.currency);
		return formatRatePrice(price, currency, fx);
	}
</script>

<section id="rates" class="bg-white px-6 py-20 md:py-28">
	<div class="mx-auto max-w-7xl">
		<div class="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
			<SectionHeading label="2027 Rates" title="Accommodation, Activities & Transfers" />
			<div class="flex items-center gap-3">
				<span class="text-xs font-semibold uppercase tracking-widest text-stone-400">Currency</span>
				<div class="inline-flex rounded-full bg-stone-100 p-1 ring-1 ring-stone-200" role="group" aria-label="Currency">
					{#each CURRENCIES as c (c)}
						<button
							type="button"
							onclick={() => (currency = c)}
							aria-pressed={currency === c}
							class="rounded-full px-4 py-2 text-sm font-semibold transition {currency === c
								? 'bg-brand text-white shadow'
								: 'text-stone-500 hover:text-stone-900'}"
						>
							{CURRENCY_META[c].symbol} {c}
						</button>
					{/each}
				</div>
			</div>
		</div>

		<div class="mt-4 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
			{#each byCategory as group (group.category)}
				<article class="flex h-full flex-col rounded-3xl bg-white p-6 ring-1 ring-stone-200 md:p-7">
					<header class="mb-4 border-b border-stone-200/80 pb-4">
						<h3 class="text-xl font-semibold text-stone-900">{CATEGORY_META[group.category].title}</h3>
						<p class="mt-1 text-xs font-medium uppercase tracking-wider text-stone-400">
							{CATEGORY_META[group.category].blurb}
						</p>
					</header>
					<ul class="flex-1 divide-y divide-stone-200/70">
						{#each group.items as rate (rate.id)}
							<li class="py-4 first:pt-0 last:pb-0">
								<div class="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
									<div class="min-w-0">
										<p class="font-semibold text-stone-900">{rate.name}</p>
										{#if rate.details}
											<p class="mt-1 text-sm leading-relaxed text-stone-500">{rate.details}</p>
										{/if}
										{#if rate.minPax || rate.maxPax}
											<p class="mt-2 text-xs font-medium text-stone-400">
												{#if rate.minPax}Min {rate.minPax} pax{/if}{#if rate.minPax && rate.maxPax} · {/if}{#if rate.maxPax}Max {rate.maxPax} pax{/if}
											</p>
										{/if}
									</div>
									<div class="shrink-0 sm:text-right">
										{#if rate.unit === 'COMPLIMENTARY'}
											<span class="text-lg font-bold text-accent">Complimentary</span>
										{:else if rate.unit === 'ON_REQUEST'}
											<span class="text-lg font-semibold text-stone-500">On request</span>
										{:else}
											{#each rate.prices as price (price.sortOrder + price.label)}
												<div class="flex items-baseline gap-2 sm:justify-end">
													<span class="text-lg font-bold text-brand">{priceText(price, group.category)}</span>
													<span class="text-xs text-stone-500">{price.label}</span>
												</div>
											{/each}
										{/if}
									</div>
								</div>
							</li>
						{/each}
					</ul>
					{#if group.category === 'HELICOPTER'}
						<p class="mt-5 rounded-2xl bg-white/70 p-4 text-xs leading-relaxed text-stone-500 ring-1 ring-stone-100">
							These supplied prices are 2026 USD reference rates only; Helicopter Horizons has not yet
							confirmed its 2027 tariff. Minimum 2 guests, per person. Flight transfers allow a maximum
							of 20 kg per person in soft-sided bags.
						</p>
					{/if}
				</article>
			{/each}
		</div>

		{#if settings.ratesFootnote}
			<p class="mt-8 rounded-2xl bg-brand/5 p-5 text-sm leading-relaxed text-stone-600 ring-1 ring-brand/10">
				<strong class="text-stone-800">2027 rate notes:</strong> {settings.ratesFootnote}
			</p>
		{/if}
	</div>
</section>
