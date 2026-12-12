import { getSettings } from '$lib/server/settings';

export const load = async () => ({ settings: await getSettings() });
