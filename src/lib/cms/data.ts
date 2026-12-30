import type { Rate, Review, SiteSettings, Tent } from './types';

export const tents: Tent[] = [
	{
		id: 'jackalberry',
		name: 'Jackalberry',
		localName: 'Mokhothombo',
		image: '/jackalberry.jpg',
		images: ['/jackalberry.jpg'],
		capacity: 2,
		pricePerNight: 1016.5,
		blurb: null,
		sortOrder: 1,
		active: true
	},
	{
		id: 'leadwood',
		name: 'Leadwood',
		localName: 'Motswiri',
		image: '/leadwood.jpg',
		images: ['/leadwood.jpg'],
		capacity: 2,
		pricePerNight: 1016.5,
		blurb: null,
		airbnbUrl: 'https://www.airbnb.com/rooms/1102817687322855986',
		sortOrder: 2,
		active: true
	},
	{
		id: 'fig-tree',
		name: 'Fig Tree',
		localName: 'Mochaba',
		image: '/fig-tree.jpg',
		images: ['/fig-tree.jpg'],
		capacity: 2,
		pricePerNight: 1016.5,
		blurb: null,
		airbnbUrl: 'https://www.airbnb.com/rooms/1102858641659803082',
		sortOrder: 3,
		active: true
	},
	{
		id: 'knobthorn',
		name: 'Knobthorn',
		localName: 'Mokhutshomo',
		image: '/knobthorn.jpg',
		images: ['/knobthorn.jpg'],
		capacity: 2,
		pricePerNight: 1016.5,
		blurb: null,
		airbnbUrl: 'https://www.airbnb.com/rooms/1102867484850200575',
		sortOrder: 4,
		active: true
	},
	{
		id: 'luxury-suite-1',
		name: 'Luxury Suite 1',
		localName: 'Luxury Tented Suite',
		image: '/luxury-tent-1.jpg',
		images: ['/luxury-tent-1.jpg', '/luxury-tent-outside.jpg', '/luxury-tent-2.jpg'],
		capacity: 2,
		pricePerNight: 3156.5,
		blurb:
			'Only 2 exclusive tents. Private outdoor shower, ensuite bathroom, and complete seasonal river-facing privacy. Includes daily breakfast.',
		airbnbUrl: 'https://www.airbnb.com/rooms/1826134875541832756',
		sortOrder: 5,
		active: true
	},
	{
		id: 'luxury-suite-2',
		name: 'Luxury Suite 2',
		localName: 'Luxury Tented Suite',
		image: '/luxury-tent-2.jpg',
		images: ['/luxury-tent-2.jpg', '/luxury-tent-outside.jpg', '/luxury-tent-1.jpg'],
		capacity: 2,
		pricePerNight: 3156.5,
		blurb:
			'Only 2 exclusive tents. Private outdoor shower, ensuite bathroom, and complete seasonal river-facing privacy. Includes daily breakfast.',
		airbnbUrl: 'https://www.airbnb.com/rooms/1826152946182384355',
		sortOrder: 6,
		active: true
	}
];

export const rates: Rate[] = [
	// Tented accommodation (per night)
	{
		id: 'standard-tent',
		category: 'GLAMPING',
		name: 'Standard Tented Accommodation',
		details:
			'Per tent, sleeps two. Shared bathroom and shower facilities. Breakfast included; no single supplement. Accommodation is bed and breakfast only; other meals at the Inn are not included.',
		minPax: 1,
		maxPax: 2,
		unit: 'PER_NIGHT',
		prices: [{ amount: 1016.5, currency: 'BWP', label: 'Per tent · Sleeps 2', sortOrder: 1 }],
		sortOrder: 1,
		active: true
	},
	{
		id: 'luxury-suite',
		category: 'GLAMPING',
		name: 'Luxury Glamping Tented Suite',
		details:
			'Per tent; two exclusive suites. Private outdoor shower, ensuite bathroom and seasonal river-facing privacy. Breakfast included. Accommodation is bed and breakfast only; other meals at the Inn are not included.',
		minPax: 1,
		maxPax: 2,
		unit: 'PER_NIGHT',
		prices: [{ amount: 3156.5, currency: 'BWP', label: 'Per tent · Sleeps 2', sortOrder: 1 }],
		sortOrder: 2,
		active: true
	},

	// Delta excursions
	{
		id: 'mokoro-day',
		category: 'EXCURSION',
		name: 'Mokoro Day Trip',
		details:
			'Includes packed lunch, short guided bush walk, park fees and qualified guide/poler. Subject to navigable water levels and safe operating conditions.',
		minPax: 1,
		maxPax: null,
		unit: 'PER_TRIP',
		prices: [
			{ amount: 3210, currency: 'BWP', label: 'Solo', sortOrder: 1 },
			{ amount: 4280, currency: 'BWP', label: 'For 2', sortOrder: 2 }
		],
		sortOrder: 1,
		active: true
	},
	{
		id: 'mokoro-2day',
		category: 'EXCURSION',
		name: '2-Day Mokoro Delta Trip',
		details:
			'All-inclusive overnight wilderness camp: all meals, premium camping equipment, qualified guide and park fees. Water activities are subject to navigable water levels and safe operating conditions.',
		minPax: 1,
		maxPax: null,
		unit: 'PER_PERSON',
		prices: [
			{ amount: 9095, currency: 'BWP', label: 'Solo', sortOrder: 1 },
			{ amount: 7062, currency: 'BWP', label: 'Per person · 2+', sortOrder: 2 }
		],
		sortOrder: 2,
		active: true
	},
	{
		id: 'boat-overnight',
		category: 'EXCURSION',
		name: '2-Day Boat Overnight Camp',
		details:
			'Minimum 2 guests. All-inclusive private motorboat excursion: meals, park fees, qualified guide, camping gear and tents. Subject to navigable water levels and safe operating conditions.',
		minPax: 2,
		maxPax: null,
		unit: 'PER_PERSON',
		prices: [{ amount: 16050, currency: 'BWP', label: 'Per person', sortOrder: 1 }],
		sortOrder: 3,
		active: true
	},
	{
		id: 'xaxaba-village',
		category: 'EXCURSION',
		name: 'Boro–Xaxaba Village Experience',
		details:
			'Full-day adventure departing approximately 06:30 and returning approximately 17:30. Includes coffee or tea beneath an ancient baobab, a community welcome, lunch and time to explore local crafts. Overnight and multi-night all-inclusive camping trips can be tailored with guided game drives and walking safaris. Prices require management confirmation before quoting.',
		minPax: null,
		maxPax: null,
		unit: 'ON_REQUEST',
		prices: [],
		sortOrder: 4,
		active: true
	},

	// Boat cruises
	{
		id: 'boat-day',
		category: 'BOAT',
		name: 'Boat Day Trip',
		details:
			'Private motorboat day trip, maximum 8 guests. Includes packed lunch, park fees and qualified guide. Subject to navigable water levels and safe operating conditions.',
		minPax: 1,
		maxPax: 8,
		unit: 'PER_TRIP',
		prices: [
			{ amount: 6955, currency: 'BWP', label: 'Up to 2 guests', sortOrder: 1 },
			{ amount: 1070, currency: 'BWP', label: 'Each extra guest', sortOrder: 2 }
		],
		sortOrder: 1,
		active: true
	},
	{
		id: 'sundowner',
		category: 'BOAT',
		name: 'Sundowner Boat Ride',
		details: 'Complimentary for all staying guests, subject to navigable water levels and safe operating conditions.',
		minPax: null,
		maxPax: null,
		unit: 'COMPLIMENTARY',
		prices: [],
		sortOrder: 2,
		active: true
	},

	// Transfers
	{
		id: 'transfer-4x4-long',
		category: 'TRANSFER',
		name: '4x4 Road Transfer · Stays of 3+ Nights',
		details:
			'Complimentary return road transfer to and from the Inn for stays of 3+ nights. Do not apply to shorter stays. If an itinerary includes a wilderness-camp night, confirm eligibility with management.',
		minPax: null,
		maxPax: null,
		unit: 'COMPLIMENTARY',
		prices: [],
		sortOrder: 1,
		active: true
	},
	{
		id: 'transfer-4x4-short',
		category: 'TRANSFER',
		name: '4x4 Road Transfer · Stays of 1–2 Nights',
		details: 'Standard return road transfer for stays of 1–2 nights.',
		minPax: null,
		maxPax: null,
		unit: 'PER_TRIP',
		prices: [{ amount: 535, currency: 'BWP', label: 'Round trip', sortOrder: 1 }],
		sortOrder: 2,
		active: true
	},
	{
		id: 'transfer-boat-oneway',
		category: 'TRANSFER',
		name: 'Scenic Boat Transfer · One-Way',
		details: 'Boat transfer directly to the Inn dock, water levels permitting.',
		minPax: null,
		maxPax: null,
		unit: 'PER_TRIP',
		prices: [{ amount: 1284, currency: 'BWP', label: 'One way', sortOrder: 1 }],
		sortOrder: 3,
		active: true
	},
	{
		id: 'transfer-boat-return',
		category: 'TRANSFER',
		name: 'Scenic Boat Transfer · Return',
		details: 'Return pick-up and drop-off by boat, water levels permitting.',
		minPax: null,
		maxPax: null,
		unit: 'PER_TRIP',
		prices: [{ amount: 2568, currency: 'BWP', label: 'Return', sortOrder: 1 }],
		sortOrder: 4,
		active: true
	},

	// Helicopter Horizons (per person, USD — minimum 2 pax)
	{
		id: 'heli-transfer-oneway',
		category: 'HELICOPTER',
		name: 'Flight Transfer · Maun to The Bell Frog (One-Way)',
		details: 		'2026 USD reference rate only; Helicopter Horizons has not confirmed its 2027 tariff. Direct transfer from Maun to The Bell Frog Inn.',
		minPax: 2,
		maxPax: null,
		unit: 'PER_PERSON',
		prices: [{ amount: 115, currency: 'USD', label: 'Per person', sortOrder: 1 }],
		sortOrder: 1,
		active: true
	},
	{
		id: 'heli-transfer-return',
		category: 'HELICOPTER',
		name: 'Flight Transfer · Maun to The Bell Frog (Return)',
		details:
			'2026 USD reference rate only; Helicopter Horizons has not confirmed its 2027 tariff. 15 minutes each way: Maun – Bell Frog – Maun.',
		minPax: 2,
		maxPax: null,
		unit: 'PER_PERSON',
		prices: [{ amount: 230, currency: 'USD', label: 'Per person', sortOrder: 1 }],
		sortOrder: 2,
		active: true
	},
	{
		id: 'heli-30-scenic',
		category: 'HELICOPTER',
		name: '30-Min Doors-Off Scenic Flight',
		details: '2026 USD reference rate only; confirm the 2027 tariff with Helicopter Horizons. Departs from and returns to The Bell Frog Inn.',
		minPax: 2,
		maxPax: null,
		unit: 'PER_PERSON',
		prices: [{ amount: 385, currency: 'USD', label: 'Per person', sortOrder: 1 }],
		sortOrder: 3,
		active: true
	},
	{
		id: 'heli-45-scenic',
		category: 'HELICOPTER',
		name: '45-Min Doors-Off Scenic Flight',
		details: '2026 USD reference rate only; confirm the 2027 tariff with Helicopter Horizons. Departs from and returns to The Bell Frog Inn.',
		minPax: 2,
		maxPax: null,
		unit: 'PER_PERSON',
		prices: [{ amount: 445, currency: 'USD', label: 'Per person', sortOrder: 1 }],
		sortOrder: 4,
		active: true
	},
	{
		id: 'heli-champagne',
		category: 'HELICOPTER',
		name: 'Remote Champagne Experience',
		details:
			'2026 USD reference rate only; confirm the 2027 tariff with Helicopter Horizons. Add-on to scenic flights, with a stop on a deserted palm island.',
		minPax: 2,
		maxPax: null,
		unit: 'PER_PERSON',
		prices: [{ amount: 50, currency: 'USD', label: 'Per person', sortOrder: 1 }],
		sortOrder: 5,
		active: true
	},
	{
		id: 'heli-elephant-havens',
		category: 'HELICOPTER',
		name: 'Elephant Havens Experience',
		details:
			'2026 USD reference rate only; confirm the 2027 tariff with Helicopter Horizons. 50-minute doors-off flight, one-hour elephant sanctuary visit and donation.',
		minPax: 2,
		maxPax: null,
		unit: 'PER_PERSON',
		prices: [{ amount: 595, currency: 'USD', label: 'Per person', sortOrder: 1 }],
		sortOrder: 6,
		active: true
	},
	{
		id: 'heli-xhoo',
		category: 'HELICOPTER',
		name: 'Xhoo Community Experience',
		details:
			'2026 USD reference rate only; confirm the 2027 tariff with Helicopter Horizons. 35-minute doors-off flight and three-hour guided cultural village tour; 25% supports community initiatives.',
		minPax: 2,
		maxPax: null,
		unit: 'PER_PERSON',
		prices: [{ amount: 535, currency: 'USD', label: 'Per person', sortOrder: 1 }],
		sortOrder: 7,
		active: true
	}
];

export const reviews: Review[] = [
	{
		id: 'sample-1',
		author: 'Sarah M.',
		location: 'London, United Kingdom',
		rating: 5,
		text: 'A magical spot on the Boro River. The mokoro trip was the highlight of our Botswana holiday — hippos, elephants and the most peaceful waterways. The pizza back at the inn was an unexpected treat!',
		date: '2025-07-14',
		source: 'AIRBNB',
		sortOrder: 1,
		active: true
	},
	{
		id: 'sample-2',
		author: 'Pieter & Anika',
		location: 'Cape Town, South Africa',
		rating: 5,
		text: 'Slept like babies in the Leadwood tent with the river sounds. The sundowner boat ride is complimentary and absolutely worth it. Friendly staff and great breakfasts.',
		date: '2025-09-02',
		source: 'AIRBNB',
		sortOrder: 2,
		active: true
	},
	{
		id: 'sample-3',
		author: 'Jonas K.',
		location: 'Berlin, Germany',
		rating: 4,
		text: 'Rustic-luxury glamping exactly as described. The helicopter flight over the Delta with Helicopter Horizons was worth every Pula. Transfer from Maun was seamless.',
		date: '2025-10-21',
		source: 'BOOKINGCOM',
		sortOrder: 3,
		active: true
	}
];

export const settings: SiteSettings = {
	heroTitle: 'Experience The Okavango Delta',
	heroSubtitle: 'The Bell Frog Way',
	contactEmail: 'tbfi.botswana@gmail.com',
	notificationEmail: 'bookings@thebellfrog.com',
	whatsapp: '26775116886',
	airbnbUrl:
		'https://www.airbnb.co.uk/rooms/1088303982104399236?source_impression_id=p3_1709318426_wPi8cIrSJVz9irCr',
	bookingcomUrl:
		'https://www.booking.com/hotel/bw/the-bell-frog-inn-maun.en-gb.html?selected_currency=BWP',
	airbnbIcalUrl: '',
	bookingcomIcalUrl: '',
	fxUsd: 0.074,
	fxEur: 0.068,
	reviewsWidgetEmbed: '',
	ratesFootnote:
		'Bell Frog rates valid 1 Jan – 31 Dec 2027. Accommodation is bed and breakfast only. Water-based activities and transfers depend on navigable water levels and safe operating conditions. If a motorboat activity cannot operate, offer the Xaxaba Village Experience or another agreed alternative and confirm any price difference before guests commit. Helicopter Horizons prices are 2026 reference rates only; confirm their 2027 tariff before quoting.'
};
