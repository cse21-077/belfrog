import type { RequestHandler } from './$types';
import { Document, HeadingLevel, Packer, Paragraph, TextRun } from 'docx';
import { prisma } from '$lib/server/db';
import { getSettings } from '$lib/server/settings';

const h = (text: string, level: (typeof HeadingLevel)[keyof typeof HeadingLevel] = HeadingLevel.HEADING_2) =>
	new Paragraph({ heading: level, spacing: { before: 320, after: 120 }, children: [new TextRun({ text, bold: true })] });

const p = (text: string, opts: { bold?: string } = {}) =>
	new Paragraph({
		spacing: { after: 120 },
		children: [
			...(opts.bold ? [new TextRun({ text: opts.bold, bold: true })] : []),
			new TextRun({ text })
		]
	});

const formatRateAmount = (amount: number, currency: string) =>
	amount.toLocaleString('en-US', {
		minimumFractionDigits: Number.isInteger(amount) ? 0 : 2,
		maximumFractionDigits: 2
	}) + ` ${currency}`;

const ABOUT_COPY = [
	'Nestled in the heart of Botswana\'s beautiful Okavango region, The Bell Frog Inn offers a unique blend of bush hospitality, sustainable agriculture, and the tranquillity of the African wilderness. Situated just 20 kilometres from Maun and 2 kilometres from the Buffalo Fence, our little piece of paradise is a place to escape the bustle of everyday life and reconnect with nature.',
	'Botswana is one of Africa\'s most remarkable countries, renowned for its extraordinary wildlife, rich cultural heritage, and vast, unspoilt landscapes. With its semi-arid climate, sandy soils, scorching summer temperatures, and unpredictable rainfall, it might seem an unlikely place to establish a farm. Yet this is precisely where we chose to put down roots, embracing the challenges of the environment and the opportunities it presents.',
	'Agriculture and tourism are at the heart of what we do. Our agro-tourism concept brings these two worlds together, combining a working farm with a relaxed and welcoming bush retreat.',
	'Our facilities include the main Inn with a restaurant, lounge, dining area, and bar, complemented by two luxury tented rooms, four standard tented rooms, and a swimming pool with its own poolside bar.',
	'Whether you\'re joining us for a meal, staying a few nights, or simply enjoying a refreshing drink beside the pool, The Bell Frog Inn offers an authentic taste of life on the edge of the magnificent Okavango Delta.'
];

const MORE_INFO_COPY = [
	'The Bell Frog Inn is nestled in the heart of the Okavango Delta, alongside the seasonal Boro River, which originates in the Southern Angolan mountains, courses through the Caprivi strip and winds through the Delta — flowing past our Bar & Restaurant when the annual flood arrives.',
	'Maun has over 55,000 inhabitants but still feels like an old frontier town. It’s an exciting off-road 40-minute drive to us, or — when water levels allow — a pleasant 35-minute boat jaunt in one of our Swamp Cruisers. On the way you’ll pass cattle, goats and donkeys — and if you’re lucky, elephants, hippos, crocodiles and an abundance of birdlife. During flood season, The Bell Frog enjoys 300 metres of beautiful waterfront.',
	'Cool off in our inviting overflow pool while enjoying our renowned artisanal pizza and legendary chicken jalapeño pocket — just ask our bartender.',
	'Our on-site restaurant and bar serves breakfast, lunch and dinner daily, with meals enjoyed overlooking the river. We happily cater to special dietary requirements with 24 hours’ notice.',
	'Each of our tented rooms offers a peaceful retreat in the heart of the African bush, complete with electricity for charging your devices and beautiful views of the seasonal river when in flood. Wake up to the sounds of nature and enjoy a delicious breakfast, included in your stay, before deciding how to spend your day. Set off on an adventure, explore the surrounding wilderness, or simply unwind by the pool and soak up the tranquillity of the Okavango Delta.'
];

const MOKORO_COPY =
	'After a light breakfast, grab a wide-brimmed hat and a packed lunch. We’ll arrange pickup directly from your accommodation and take you gliding through the tranquil waterways of the Okavango Delta, surrounded by rich biodiversity.';

const HELI_COPY =
	'We’ve partnered with Helicopter Horizons for an incredible scenic flight over the south-western Okavango Delta. Doors are removed for unrestricted views, headsets keep you in touch with expert pilots, and you’ll soar above palm islands and lagoons. Choose from direct flight transfers, 30 & 45-minute doors-off scenic flights, or the Elephant Havens and Xhoo Community experiences.';

const RESTAURANT_COPY = [
	'Good food, cold drinks, and Okavango river views.',
	'At The Bell Frog Inn, we keep things simple, fresh, and unhurried. Born out of years of riverside vegetable farming along the Boro River, our kitchen brings homegrown ingredients straight to your table. No rush, no fuss, just great flavours in the heart of the Delta.',
	'Artisanal wood-fired pizzas: Crispy, stone-oven baked to order and topped with fresh local produce; our signature crowd-pleaser after a morning on the water.',
	'Hearty casual bites: From our local-favourite chicken and jalapeño pockets to relaxed pub-style plates, ideal for long, lazy afternoons.',
	'Breakfast and bush packs: Fuel up before your safari with a riverside breakfast, or grab a freshly packed lunch to take along on your boat or mokoro excursion.',
	'Ice-cold drinks: Pull up a seat at the bar or sink into a hammock with a cold beer, cocktail, or refreshment overlooking the river.'
];

const XAXABA_COPY = [
	'Discover the heart of the Okavango Delta. Full-day adventure. Departure approximately 06:30 from The Bell Frog Inn; return approximately 17:30.',
	'Join us for an unforgettable journey into the heart of the Okavango Delta, where spectacular wilderness, abundant wildlife and the warmth of a traditional village community await.',
	'Our adventure begins at The Bell Frog Inn at approximately 06:30, heading deep into the Delta’s beautiful landscapes. After about an hour’s drive, we stop beneath a magnificent, ancient baobab tree to enjoy a refreshing cup of coffee or tea before continuing towards Xaxaba Village.',
	'Although not officially a game drive, the journey offers exceptional opportunities to encounter Botswana’s remarkable wildlife. You may well see as much, if not more, than on a traditional safari through Moremi’s South Gate or the Khwai region. The journey itself is very much part of the adventure.',
	'After approximately four hours of travelling through the wilderness, we arrive at Xaxaba, where the friendly local community welcomes us with traditional songs and dances, offering a wonderful glimpse into life and culture in the heart of the Delta.',
	'You’ll also have the opportunity to admire and purchase beautiful handwoven baskets and other locally made crafts. There is absolutely no obligation to buy anything, although your support is greatly appreciated and contributes directly to the livelihoods of the local community.',
	'Following a leisurely lunch and some time to relax and soak up the atmosphere, we set off on another exciting journey through the wilderness, returning to The Bell Frog Inn at approximately 17:30.',
	'For those who would like to extend their adventure, we can arrange overnight camping or multi-night stays, with additional activities tailored to your interests. These may include afternoon game drives, guided walking safaris and other unforgettable bush experiences.',
	'Whether you join us for a single day or stay a little longer, this is an opportunity to experience the Okavango Delta beyond the usual tourist routes, its wildlife, its landscapes and, most importantly, its people. The best of the Delta is right in our back garden.',
	'Rates are not yet published. Contact us for current availability and pricing.'
];

const DIRECTIONS_COPY = [
	'Set your Google Maps navigation from your destination to Boro Prison Road.',
	'Once you reach Boro Prison Road, turn left and continue driving along that track towards the Boro area.',
	'Keep an eye out for our “Bell Frog Inn” directional signs along the way, which will lead you straight to our entrance.',
	'Note: We recommend a 4x4 or high-clearance vehicle for the local sandy tracks.',
	'Important: Please do not set Google Maps directly to Bell Frog Inn for driving directions. Google Maps currently has a glitch where it doesn’t recognize our direct access track from Maun, so searching for our Inn directly routes you on a massive 6-hour detour around the region. In reality, the drive from Maun City Centre to Bell Frog Inn takes only about 40 minutes.',
	'If you get lost or need live assistance along the way, please give us a call or WhatsApp +267 75 116 886, and we’ll guide you straight in!'
];

const FAQ_COPY: [string, string][] = [
	[
		'Do you have a restaurant that serves dinner?',
		'Yes, we have an on-site restaurant and bar that serves breakfast, lunch, and dinner daily. You are welcome to enjoy your meals overlooking the river, and we can also cater to special dietary requirements with a 24-hour advance notice.'
	],
	[
		'Can a small car reach your facility? If not, are you willing to pick up those that want to book accommodation with you?',
		'No, a small sedan cannot reach the property — a high-clearance 4x4 vehicle is required. Transfer options from Maun: 4x4 Road Transfer (3+ nights) complimentary; 4x4 Road Transfer (1–2 nights) P500 round trip; Scenic Boat Transfer P1,200 one-way / P2,400 return; Helicopter Transfer $115 USD one-way / $230 USD return (min 2 PAX).'
	],
	[
		'Do you have a double bed instead of two single beds?',
		'Yes, our Luxury Tents are furnished with comfortable double beds. Our Standard Tents are configured with two single (twin) beds.'
	],
	[
		'Are there private bathrooms in the rooms or a separate shared shower/toilet facility?',
		'Luxury Tents feature private en-suite bathrooms located directly inside the tent. Standard Tents feature dedicated shared bathrooms/showers, located just a few steps outside the tent.'
	],
	[
		'Where are you located?',
		'We are located along the scenic Boro River on the edge of the Okavango Delta, just outside Maun, Botswana.'
	]
];

export const GET: RequestHandler = async () => {
	const [settings, tents, rates, reviewsCount] = await Promise.all([
		getSettings(),
		prisma.tent.findMany({ where: { active: true }, orderBy: { sortOrder: 'asc' } }),
		prisma.rate.findMany({
			where: { active: true },
			include: { prices: { orderBy: { sortOrder: 'asc' } } },
			orderBy: [{ category: 'asc' }, { sortOrder: 'asc' }]
		}),
		prisma.review.count()
	]);

	const categoryOrder: Record<string, string> = {
		GLAMPING: 'Tented Accommodation',
		EXCURSION: 'Delta Excursions',
		BOAT: 'Boat Cruises',
		TRANSFER: 'Road & Boat Transfers',
		HELICOPTER: 'Helicopter Horizons Flights'
	};

	const children: Paragraph[] = [
		h('The Bell Frog Inn — Website Copy', HeadingLevel.TITLE),
		p(`Exported from the CMS. Bell Frog rates are valid 1 Jan–31 Dec 2027. Reviews managed in the CMS (${reviewsCount} published) are guest content and excluded.`, {}),

		h('Hero'),
		p(settings.heroSubtitle, { bold: `${settings.heroTitle} — ` }),

		h('Stay — Rates & Booking'),
		p('Complimentary Wi-Fi access at the bar on request.'),
		p('A 50% non-refundable deposit required for direct bookings only.'),
		p('Bank card facility available — no cash transactions required.'),
	];

	for (const tent of tents) {
		children.push(
			p(
				` — Sleeps ${tent.capacity} (maximum ${tent.capacity} guests)${tent.pricePerNight != null ? `, ${formatRateAmount(tent.pricePerNight, 'BWP')} per tent per night` : ''}${tent.blurb ? `. ${tent.blurb}` : ''}.`,
				{ bold: `${tent.name} (${tent.localName})` }
			)
		);
	}

	children.push(h('2027 Activities & Transfer Rates'));

	for (const [category, title] of Object.entries(categoryOrder)) {
		const items = rates.filter((r) => r.category === category);
		if (items.length === 0) continue;
		children.push(h(title, HeadingLevel.HEADING_3));
		for (const rate of items) {
			const priceText =
				rate.unit === 'COMPLIMENTARY'
					? 'Complimentary'
					: rate.unit === 'ON_REQUEST'
						? 'On request'
						: rate.prices
								.map((pr) => `${pr.amount != null ? formatRateAmount(pr.amount, pr.currency) : ''} ${pr.label}`.trim())
								.join(' | ') || '—';
			children.push(
				p(` — ${priceText}${rate.minPax ? ` (min ${rate.minPax} pax)` : ''}. ${rate.details}`, {
					bold: rate.name
				})
			);
		}
	}

	children.push(
		h('About'),
		...ABOUT_COPY.map((text) => p(text)),
		h('More About Your Stay'),
		...MORE_INFO_COPY.map((text) => p(text)),
		h('Experiences'),
		p(MOKORO_COPY, { bold: 'Mokoro Trips. ' }),
		p(HELI_COPY, { bold: 'Doors-Off Helicopter Flights (Helicopter Horizons). ' }),
		h('Boro–Xaxaba Village Experience'),
		...XAXABA_COPY.map((text) => p(text)),
		h('Restaurant'),
		...RESTAURANT_COPY.map((text) => p(text)),
		h('Directions — How to Get to The Bell Frog'),
		...DIRECTIONS_COPY.map((text) => p(text)),
		h('Frequently Asked Questions'),
		...FAQ_COPY.flatMap(([q, a]) => [p('', { bold: q }), p(a)]),
		h('Footer / Contact'),
		p(settings.contactEmail, { bold: 'Email: ' }),
		p(`WhatsApp: (+267) ${settings.whatsapp.slice(3, 7)} ${settings.whatsapp.slice(7)}`),
		p('Boro River, Okavango Delta, Botswana', { bold: 'Location: ' }),
		p(settings.ratesFootnote, { bold: 'Rates footnote: ' })
	);

	const doc = new Document({
		sections: [{ children }]
	});

	const buffer = await Packer.toBuffer(doc);

	return new Response(new Uint8Array(buffer), {
		headers: {
			'content-type': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
			'content-disposition': 'attachment; filename="bellfrog-website-copy.docx"'
		}
	});
};
