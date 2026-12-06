<script lang="ts">
	import SectionHeading from './SectionHeading.svelte';
</script>

<section id="about" class="bg-white px-6 py-20 md:py-28">
	<div class="mx-auto max-w-7xl">
		<SectionHeading label="About Us" title="A Little Piece of Heaven in the Okavango" />

		<div class="grid items-center gap-12 lg:grid-cols-2">
			<div class="space-y-6 text-stone-700 leading-relaxed">
				<p>
					Nestled in the heart of Botswana's beautiful Okavango region, The Bell Frog Inn offers a unique blend of bush hospitality, sustainable agriculture, and the tranquillity of the African wilderness. Situated just <strong>20 kilometres from Maun</strong> and <strong>2 kilometres from the Buffalo Fence</strong>, our little piece of paradise is a place to escape the bustle of everyday life and reconnect with nature.
				</p>
				<p>
					Botswana is one of Africa's most remarkable countries, renowned for its extraordinary wildlife, rich cultural heritage, and vast, unspoilt landscapes. With its semi-arid climate, sandy soils, scorching summer temperatures, and unpredictable rainfall, it might seem an unlikely place to establish a farm. Yet this is precisely where we chose to put down roots, embracing the challenges of the environment and the opportunities it presents.
				</p>
				<p>
					Agriculture and tourism are at the heart of what we do. Our agro-tourism concept brings these two worlds together, combining a working farm with a relaxed and welcoming bush retreat.
				</p>
				<p>
					Our facilities include a charming main lodge with a restaurant, lounge, dining area, and bar, complemented by <strong>two luxury tented rooms</strong>, <strong>four standard tented rooms</strong>, and a swimming pool with its own poolside bar.
				</p>
				<p>
					Whether you're joining us for a meal, staying a few nights, or simply enjoying a refreshing drink beside the pool, The Bell Frog Inn offers an authentic taste of life on the edge of the magnificent Okavango Delta.
				</p>
			</div>

			<div class="grid grid-cols-1 gap-4 sm:grid-cols-3 sm:grid-rows-2">
				<!-- Large feature: pizza & drinks served at the bar (spans 2 cols, 2 rows on desktop) -->
				<div class="col-span-1 sm:col-span-2 sm:row-span-2 overflow-hidden rounded-3xl bg-stone-100">
					<img
						src="/about-serve.jpg"
						alt="Fresh pizza and drinks served at the Bell Frog bar"
						class="h-full w-full object-cover aspect-[4/3] rounded-3xl"
					/>
				</div>

				<!-- Top-right: boat trip boarding -->
				<div class="overflow-hidden rounded-3xl bg-stone-100">
					<img
						src="/about-boat.jpg"
						alt="Guests boarding a boat at the dock"
						class="h-full w-full object-cover aspect-[4/3] rounded-3xl"
					/>
				</div>

				<!-- Middle-right: guests at the lodge table -->
				<div class="overflow-hidden rounded-3xl bg-stone-100">
					<img
						src="/about-table.jpg"
						alt="Guests relaxing together at the lodge"
						class="h-full w-full object-cover aspect-[4/3] rounded-3xl"
					/>
				</div>
			</div>
		</div>
	</div>
</section>
