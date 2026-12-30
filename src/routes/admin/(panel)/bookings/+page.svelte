<script lang="ts">
	import { resolve } from '$app/paths';
	import { enhance } from '$app/forms';
	import { cardCls } from '$lib/admin/ui';

	let { data, form } = $props();

	const filters = ['ALL', 'PENDING', 'CONFIRMED', 'CANCELLED'];
	let expandedBookingId = $state<string | null>(null);

	function pageHref(page: number) {
		const status = data.filter === 'ALL' ? '' : `status=${encodeURIComponent(data.filter)}&`;
		return resolve(`/admin/bookings?${status}page=${page}`);
	}

	function formatDate(date: Date) {
		return date.toISOString().slice(0, 10);
	}

</script>

<div class="mb-8 flex flex-wrap items-center justify-between gap-4">
	<h1 class="text-3xl font-bold text-stone-900">Bookings</h1>
	<div class="flex gap-2">
		{#each filters as f (f)}
			<a
				href={resolve(f === 'ALL' ? '/admin/bookings' : `/admin/bookings?status=${f}`)}
				class="rounded-full px-4 py-2 text-sm font-semibold transition {data.filter === f
					? 'bg-brand text-white'
					: 'bg-white text-stone-600 ring-1 ring-stone-200 hover:bg-stone-50'}"
			>
				{f}
			</a>
		{/each}
	</div>
</div>

{#if form?.message}
	<p class="mb-4 rounded-xl bg-brand/10 px-4 py-3 text-sm font-semibold text-brand ring-1 ring-brand/20">
		{form.message}
	</p>
{/if}

<div class="{cardCls} overflow-hidden p-0">
	{#if data.bookings.length === 0}
		<p class="p-8 text-sm text-stone-500">No bookings found.</p>
	{:else}
		<div class="overflow-x-auto">
			<table class="w-full">
				<thead class="bg-stone-50">
					<tr>
						<th class="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-stone-500">Code</th>
						<th class="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-stone-500">Guest</th>
						<th class="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-stone-500">Dates</th>
						<th class="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-stone-500">Guests</th>
						<th class="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-stone-500">Source</th>
						<th class="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-stone-500">Status</th>
						<th class="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-stone-500">Details</th>
						<th class="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider text-stone-500">Actions</th>
					</tr>
				</thead>
				<tbody class="divide-y divide-stone-100">
					{#each data.bookings as booking (booking.id)}
						<tr>
							<td class="px-4 py-3 font-mono text-sm text-stone-700">{booking.code}</td>
							<td class="px-4 py-3">
								<p class="text-sm font-medium text-stone-900">{booking.guestName}</p>
								<p class="text-xs text-stone-500">{booking.email}</p>
							</td>
							<td class="px-4 py-3 text-sm text-stone-700">
								{formatDate(booking.checkIn)} → {formatDate(booking.checkOut)}
							</td>
							<td class="px-4 py-3 text-sm text-stone-700">{booking.guests}</td>
							<td class="px-4 py-3 text-sm text-stone-700">{booking.source}</td>
							<td class="px-4 py-3">
								<span
									class="inline-flex rounded-full px-2.5 py-1 text-xs font-semibold {booking.status === 'CONFIRMED'
										? 'bg-brand/10 text-brand'
										: booking.status === 'CANCELLED'
											? 'bg-stone-200 text-stone-500'
											: 'bg-accent-700/10 text-accent-700'}"
								>
									{booking.status}
								</span>
							</td>
							<td class="px-4 py-3">
								<button
									type="button"
									aria-expanded={expandedBookingId === booking.id}
									onclick={() => (expandedBookingId = expandedBookingId === booking.id ? null : booking.id)}
									class="whitespace-nowrap rounded-full bg-brand/10 px-3 py-1.5 text-xs font-semibold text-brand hover:bg-brand hover:text-white"
								>
									{expandedBookingId === booking.id ? 'Hide details' : 'View all details'}
								</button>
							</td>
							<td class="px-4 py-3">
								<div class="flex justify-end gap-2">
									{#if booking.status !== 'CONFIRMED'}
										<form method="POST" action="?/setStatus" use:enhance>
											<input type="hidden" name="id" value={booking.id} />
											<input type="hidden" name="status" value="CONFIRMED" />
											<button type="submit" class="rounded-full bg-brand/10 px-3 py-1.5 text-xs font-semibold text-brand hover:bg-brand hover:text-white">
												Confirm
											</button>
										</form>
									{/if}
									{#if booking.status !== 'CANCELLED'}
										<form method="POST" action="?/setStatus" use:enhance>
											<input type="hidden" name="id" value={booking.id} />
											<input type="hidden" name="status" value="CANCELLED" />
											<button type="submit" class="rounded-full bg-accent-700/10 px-3 py-1.5 text-xs font-semibold text-accent-700 hover:bg-accent-700 hover:text-white">
												Cancel
											</button>
										</form>
									{/if}
								</div>
							</td>
						</tr>
						{#if expandedBookingId === booking.id}
							<tr>
								<td colspan="8" class="border-t border-stone-100 bg-stone-50/70 px-5 py-5">
									<div class="rounded-2xl bg-white p-5 ring-1 ring-stone-200">
										<div class="flex flex-wrap items-start justify-between gap-3">
											<div>
												<h3 class="text-lg font-semibold text-stone-900">Booking {booking.code}</h3>
												<p class="mt-1 break-all font-mono text-xs text-stone-400">ID: {booking.id}</p>
											</div>
											<p class="text-xs text-stone-500">Submitted {formatDate(booking.createdAt)}</p>
										</div>
										<dl class="mt-4 grid gap-x-6 gap-y-4 sm:grid-cols-2 lg:grid-cols-4">
											<div>
												<dt class="text-xs font-semibold uppercase tracking-wide text-stone-400">Guest name</dt>
												<dd class="mt-1 text-sm text-stone-800">{booking.guestName}</dd>
											</div>
											<div>
												<dt class="text-xs font-semibold uppercase tracking-wide text-stone-400">Email</dt>
												<dd class="mt-1 break-all text-sm text-stone-800">
													<a class="underline hover:text-brand" href="mailto:{booking.email}">{booking.email}</a>
												</dd>
											</div>
											<div>
												<dt class="text-xs font-semibold uppercase tracking-wide text-stone-400">Phone / WhatsApp</dt>
												<dd class="mt-1 text-sm text-stone-800">
													{#if booking.phone}
														<a class="underline hover:text-brand" href="tel:{booking.phone}">{booking.phone}</a>
														{#if booking.phone.replace(/\D/g, '')}
															<a
																class="ml-3 font-semibold text-brand underline hover:text-brand-700"
																href="https://wa.me/{booking.phone.replace(/\D/g, '')}"
																target="_blank"
																rel="noopener noreferrer"
															>
																WhatsApp
															</a>
														{/if}
													{:else}
														Not provided
													{/if}
												</dd>
											</div>
											<div>
												<dt class="text-xs font-semibold uppercase tracking-wide text-stone-400">Tent</dt>
												<dd class="mt-1 text-sm text-stone-800">{booking.tent?.name ?? 'No tent selected'}</dd>
											</div>
											<div>
												<dt class="text-xs font-semibold uppercase tracking-wide text-stone-400">Check-in</dt>
												<dd class="mt-1 text-sm text-stone-800">{formatDate(booking.checkIn)}</dd>
											</div>
											<div>
												<dt class="text-xs font-semibold uppercase tracking-wide text-stone-400">Check-out</dt>
												<dd class="mt-1 text-sm text-stone-800">{formatDate(booking.checkOut)}</dd>
											</div>
											<div>
												<dt class="text-xs font-semibold uppercase tracking-wide text-stone-400">Guests</dt>
												<dd class="mt-1 text-sm text-stone-800">{booking.guests}</dd>
											</div>
											<div>
												<dt class="text-xs font-semibold uppercase tracking-wide text-stone-400">Source and status</dt>
												<dd class="mt-1 text-sm text-stone-800">{booking.source} · {booking.status}</dd>
											</div>
											<div class="sm:col-span-2 lg:col-span-4">
												<dt class="text-xs font-semibold uppercase tracking-wide text-stone-400">Guest notes / requests</dt>
												<dd class="mt-1 whitespace-pre-wrap break-words text-sm text-stone-800">
													{booking.notes || 'No notes provided'}
												</dd>
											</div>
										</dl>
										{#if booking.blocks.length > 0}
											<div class="mt-5 border-t border-stone-100 pt-4">
												<h4 class="text-sm font-semibold text-stone-800">Linked calendar blocks</h4>
												<ul class="mt-2 space-y-2 text-sm text-stone-600">
													{#each booking.blocks as block (block.id)}
														<li>
															{formatDate(block.start)} – {formatDate(block.end)}
															<span class="text-stone-400">· {block.source}</span>
															{#if block.summary}<span> · {block.summary}</span>{/if}
														</li>
													{/each}
												</ul>
											</div>
										{/if}
									</div>
								</td>
							</tr>
						{/if}
					{/each}
				</tbody>
			</table>
		</div>
	{/if}
</div>

{#if data.totalPages > 1}
	<nav aria-label="Booking pages" class="mt-5 flex flex-wrap items-center justify-between gap-3">
		<p class="text-sm text-stone-500">
			Showing {(data.page - 1) * 50 + 1}–{Math.min(data.page * 50, data.total)} of {data.total} bookings
		</p>
		<div class="flex items-center gap-2">
			<a
				href={pageHref(Math.max(1, data.page - 1))}
				aria-disabled={data.page === 1}
				class="rounded-full px-4 py-2 text-sm font-semibold {data.page === 1
					? 'pointer-events-none bg-stone-100 text-stone-400'
					: 'bg-white text-stone-700 ring-1 ring-stone-200 hover:bg-stone-50'}"
			>
				Previous
			</a>
			<span class="px-2 text-sm text-stone-600">Page {data.page} of {data.totalPages}</span>
			<a
				href={pageHref(Math.min(data.totalPages, data.page + 1))}
				aria-disabled={data.page === data.totalPages}
				class="rounded-full px-4 py-2 text-sm font-semibold {data.page === data.totalPages
					? 'pointer-events-none bg-stone-100 text-stone-400'
					: 'bg-white text-stone-700 ring-1 ring-stone-200 hover:bg-stone-50'}"
			>
				Next
			</a>
		</div>
	</nav>
{:else if data.total > 0}
	<p class="mt-4 text-sm text-stone-500">Showing all {data.total} bookings.</p>
{/if}
