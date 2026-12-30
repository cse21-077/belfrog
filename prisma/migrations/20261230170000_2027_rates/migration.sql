ALTER TABLE "rate_prices"
ALTER COLUMN "amount" TYPE DOUBLE PRECISION
USING "amount"::DOUBLE PRECISION;

ALTER TABLE "tents"
ALTER COLUMN "price_per_night" TYPE DOUBLE PRECISION
USING "price_per_night"::DOUBLE PRECISION;

UPDATE "tents"
SET "price_per_night" = 1016.5
WHERE "id" IN ('jackalberry', 'leadwood', 'fig-tree', 'knobthorn');

UPDATE "tents"
SET "price_per_night" = 3156.5
WHERE "id" IN ('luxury-suite-1', 'luxury-suite-2');

UPDATE "rate_prices" SET "amount" = 1016.5, "label" = 'Per tent · Sleeps 2'
WHERE "rate_id" = 'standard-tent' AND "sort_order" = 1;
UPDATE "rate_prices" SET "amount" = 3156.5, "label" = 'Per tent · Sleeps 2'
WHERE "rate_id" = 'luxury-suite' AND "sort_order" = 1;

UPDATE "rates"
SET "details" = 'Per tent, sleeps two. Shared bathroom and shower facilities. Breakfast included; no single supplement. Accommodation is bed and breakfast only; other meals at the Inn are not included.'
WHERE "id" = 'standard-tent';
UPDATE "rates"
SET "details" = 'Per tent; two exclusive suites. Private outdoor shower, ensuite bathroom and seasonal river-facing privacy. Breakfast included. Accommodation is bed and breakfast only; other meals at the Inn are not included.'
WHERE "id" = 'luxury-suite';

UPDATE "rates"
SET "details" = 'Includes packed lunch, short guided bush walk, park fees and qualified guide/poler. Subject to navigable water levels and safe operating conditions.'
WHERE "id" = 'mokoro-day';
UPDATE "rate_prices" SET "amount" = 3210, "label" = 'Solo'
WHERE "rate_id" = 'mokoro-day' AND "sort_order" = 1;
UPDATE "rate_prices" SET "amount" = 4280, "label" = 'For 2'
WHERE "rate_id" = 'mokoro-day' AND "sort_order" = 2;

UPDATE "rates"
SET "details" = 'All-inclusive overnight wilderness camp: all meals, premium camping equipment, qualified guide and park fees. Water activities are subject to navigable water levels and safe operating conditions.'
WHERE "id" = 'mokoro-2day';
UPDATE "rate_prices" SET "amount" = 9095, "label" = 'Solo'
WHERE "rate_id" = 'mokoro-2day' AND "sort_order" = 1;
UPDATE "rate_prices" SET "amount" = 7062, "label" = 'Per person · 2+'
WHERE "rate_id" = 'mokoro-2day' AND "sort_order" = 2;

UPDATE "rates"
SET "details" = 'Minimum 2 guests. All-inclusive private motorboat excursion: meals, park fees, qualified guide, camping gear and tents. Subject to navigable water levels and safe operating conditions.'
WHERE "id" = 'boat-overnight';
UPDATE "rate_prices" SET "amount" = 16050
WHERE "rate_id" = 'boat-overnight' AND "sort_order" = 1;

UPDATE "rates"
SET "details" = 'Private motorboat day trip, maximum 8 guests. Includes packed lunch, park fees and qualified guide. Subject to navigable water levels and safe operating conditions.'
WHERE "id" = 'boat-day';
UPDATE "rate_prices" SET "amount" = 6955, "label" = 'Up to 2 guests'
WHERE "rate_id" = 'boat-day' AND "sort_order" = 1;
UPDATE "rate_prices" SET "amount" = 1070, "label" = 'Each extra guest'
WHERE "rate_id" = 'boat-day' AND "sort_order" = 2;

UPDATE "rates"
SET "details" = 'Complimentary for all staying guests, subject to navigable water levels and safe operating conditions.'
WHERE "id" = 'sundowner';

UPDATE "rates"
SET "details" = 'Complimentary return road transfer to and from the Inn for stays of 3+ nights. Do not apply to shorter stays. If an itinerary includes a wilderness-camp night, confirm eligibility with management.'
WHERE "id" = 'transfer-4x4-long';
UPDATE "rates"
SET "details" = 'Standard round-trip road transfer.'
WHERE "id" = 'transfer-4x4-short';
UPDATE "rate_prices" SET "amount" = 535
WHERE "rate_id" = 'transfer-4x4-short' AND "sort_order" = 1;

UPDATE "rates"
SET "details" = 'Boat transfer directly to the Inn dock, water levels permitting.'
WHERE "id" = 'transfer-boat-oneway';
UPDATE "rate_prices" SET "amount" = 1284
WHERE "rate_id" = 'transfer-boat-oneway' AND "sort_order" = 1;
UPDATE "rates"
SET "details" = 'Return pick-up and drop-off by boat, water levels permitting.'
WHERE "id" = 'transfer-boat-return';
UPDATE "rate_prices" SET "amount" = 2568
WHERE "rate_id" = 'transfer-boat-return' AND "sort_order" = 1;

INSERT INTO "rates" (
	"id", "category", "name", "details", "min_pax", "max_pax", "unit", "sort_order", "active"
) VALUES (
	'xaxaba-village',
	'EXCURSION',
	'Boro–Xaxaba Village Experience',
	'Full-day adventure departing approximately 06:30 and returning approximately 17:30. Includes coffee or tea beneath an ancient baobab, a community welcome, lunch and time to explore local crafts. Overnight and multi-night all-inclusive camping trips can be tailored with guided game drives and walking safaris. Prices require management confirmation before quoting.',
	NULL,
	NULL,
	'ON_REQUEST',
	4,
	true
)
ON CONFLICT ("id") DO UPDATE SET
	"category" = EXCLUDED."category",
	"name" = EXCLUDED."name",
	"details" = EXCLUDED."details",
	"min_pax" = EXCLUDED."min_pax",
	"max_pax" = EXCLUDED."max_pax",
	"unit" = EXCLUDED."unit",
	"sort_order" = EXCLUDED."sort_order",
	"active" = EXCLUDED."active";

UPDATE "rates" SET "details" = '2026 USD reference rate only; Helicopter Horizons has not confirmed its 2027 tariff. Minimum 2 guests, per person. Direct transfer from Maun to The Bell Frog Inn. Flight transfers allow a maximum of 20 kg per person in soft-sided bags.'
WHERE "id" = 'heli-transfer-oneway';
UPDATE "rates" SET "details" = '2026 USD reference rate only; Helicopter Horizons has not confirmed its 2027 tariff. Minimum 2 guests, per person. 15 minutes each way: Maun – Bell Frog – Maun. Flight transfers allow a maximum of 20 kg per person in soft-sided bags.'
WHERE "id" = 'heli-transfer-return';
UPDATE "rates" SET "details" = '2026 USD reference rate only; confirm the 2027 tariff with Helicopter Horizons. Minimum 2 guests, per person. 30-minute doors-off scenic flight departing from and returning to The Bell Frog Inn.'
WHERE "id" = 'heli-30-scenic';
UPDATE "rates" SET "details" = '2026 USD reference rate only; confirm the 2027 tariff with Helicopter Horizons. Minimum 2 guests, per person. 45-minute doors-off scenic flight departing from and returning to The Bell Frog Inn.'
WHERE "id" = 'heli-45-scenic';
UPDATE "rates" SET "details" = '2026 USD reference rate only; confirm the 2027 tariff with Helicopter Horizons. Minimum 2 guests, per person. Add-on to scenic flights, with a stop on a deserted palm island.'
WHERE "id" = 'heli-champagne';
UPDATE "rates" SET "details" = '2026 USD reference rate only; confirm the 2027 tariff with Helicopter Horizons. Minimum 2 guests, per person. 50-minute doors-off flight, one-hour elephant sanctuary visit and donation.'
WHERE "id" = 'heli-elephant-havens';
UPDATE "rates" SET "details" = '2026 USD reference rate only; confirm the 2027 tariff with Helicopter Horizons. Minimum 2 guests, per person. 35-minute doors-off flight and three-hour guided cultural village tour; 25% supports community initiatives.'
WHERE "id" = 'heli-xhoo';

INSERT INTO "settings" ("key", "value")
VALUES (
	'ratesFootnote',
	'Bell Frog rates valid 1 Jan – 31 Dec 2027. Accommodation is bed and breakfast only. Water-based activities and transfers depend on navigable water levels and safe operating conditions. If a motorboat activity cannot operate, offer the Xaxaba Village Experience or another agreed alternative and confirm any price difference before guests commit. Helicopter Horizons prices are 2026 reference rates only; confirm their 2027 tariff before quoting.'
)
ON CONFLICT ("key") DO UPDATE SET "value" = EXCLUDED."value";
