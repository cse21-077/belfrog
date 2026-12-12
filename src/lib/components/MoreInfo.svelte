<script lang="ts">
	import { resolve } from '$app/paths';
	import SectionHeading from './SectionHeading.svelte';
</script>

<section id="more-info" class="bg-white px-6 py-20 md:py-28">
	<div class="mx-auto max-w-7xl">
		<SectionHeading label="The Details" title="More About Your Stay" />

		<div class="grid items-center gap-12 lg:grid-cols-2">
			<div class="order-2 lg:order-1">
				<div class="grid grid-cols-2 gap-4">
					<div class="aspect-[3/4] overflow-hidden rounded-3xl">
						<video
							autoplay
							muted
							loop
							playsinline
							class="h-full w-full object-cover"
						>
							<source src="/pizza.mp4" type="video/mp4" />
						</video>
					</div>
					<div class="aspect-[3/4] overflow-hidden rounded-3xl">
						<img
							src="/pizzainfire.jpg"
							alt="Artisanal pizza baked in a wood-fired oven"
							class="h-full w-full object-cover"
						/>
					</div>
					<div class="col-span-2 aspect-[16/9] overflow-hidden rounded-3xl">
						<img
							src="/about-serve.jpg"
							alt="Pizza and drinks served at the restaurant and bar"
							class="h-full w-full object-cover"
						/>
					</div>
				</div>
			</div>

			<div class="order-1 space-y-6 leading-relaxed text-stone-700 lg:order-2">
				<p>
					Good food, cold drinks, and Okavango River views. At The Bell Frog Inn restaurant, years of
					riverside vegetable farming along the Boro River bring homegrown ingredients straight to your
					table. Enjoy wood-fired pizzas, casual bites, breakfast, bush packs, and refreshments at an
					unhurried pace.
					<a href={resolve('/restaurant')} class="font-semibold text-brand underline underline-offset-4 hover:text-brand-700">
						Discover our restaurant
					</a>
				</p>
				<p>
					The Bell Frog Inn is nestled in the heart of the Okavango Delta, alongside the <strong>seasonal Boro River</strong>, which originates in the Southern Angolan mountains, courses through the Caprivi strip and winds through the Delta — flowing past our Bar &amp; Restaurant when the annual flood arrives.
				</p>
				<p>
					Maun has over 55,000 inhabitants but still feels like an old frontier town. It’s an exciting off-road 40-minute drive to us, or — when water levels allow — a pleasant 35-minute boat jaunt in one of our Swamp Cruisers. On the way you’ll pass cattle, goats and donkeys — and if you’re lucky, elephants, hippos, crocodiles and an abundance of birdlife. During flood season, The Bell Frog enjoys 300 metres of beautiful waterfront.
				</p>
				<p>
					Each of our tented rooms offers a peaceful retreat in the heart of the African bush, complete with electricity for charging your devices and beautiful views of the seasonal river when in flood. Wake up to the sounds of nature and enjoy a delicious breakfast, included in your stay, before deciding how to spend your day. Set off on an adventure, explore the surrounding wilderness, or simply unwind by the pool and soak up the tranquillity of the Okavango Delta.
				</p>
			</div>
		</div>
	</div>
</section>
