import { fail } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';
import { prisma } from '$lib/server/db';

export const load: PageServerLoad = async ({ url }) => {
	const status = url.searchParams.get('status');
	const where =
		status && ['PENDING', 'CONFIRMED', 'CANCELLED'].includes(status) ? { status: status as never } : {};
	const pageSize = 50;
	const requestedPage = Number.parseInt(url.searchParams.get('page') ?? '1', 10);
	const safeRequestedPage = Number.isFinite(requestedPage) && requestedPage > 0 ? requestedPage : 1;
	const total = await prisma.booking.count({ where });
	const totalPages = Math.max(1, Math.ceil(total / pageSize));
	const page = Math.min(safeRequestedPage, totalPages);

	const bookings = await prisma.booking.findMany({
		where,
		include: {
			tent: { select: { id: true, name: true } },
			blocks: { orderBy: { start: 'asc' } }
		},
		orderBy: { createdAt: 'desc' },
		skip: (page - 1) * pageSize,
		take: pageSize
	});

	return { bookings, filter: status ?? 'ALL', page, totalPages, total };
};

export const actions: Actions = {
	setStatus: async ({ request }) => {
		const form = await request.formData();
		const id = String(form.get('id') ?? '');
		const status = String(form.get('status') ?? '');

		if (!['PENDING', 'CONFIRMED', 'CANCELLED'].includes(status)) {
			return fail(400, { message: 'Invalid status' });
		}

		const existing = await prisma.booking.findUnique({ where: { id } });
		if (!existing) return fail(404, { message: 'Booking not found' });

		await prisma.booking.update({ where: { id }, data: { status: status as never } });
		return { message: `Booking ${existing.code} is now ${status.toLowerCase()}.` };
	}
};
