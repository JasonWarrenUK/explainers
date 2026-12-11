import { error } from '@sveltejs/kit';
import { getExplainer } from '$lib/data/explainers';
import { explainerComponents } from '$lib/components/explainers/registry';
import { ENTRY_ROUTE_PARAM, contextLink, parseEntryRoute } from '$lib/navigation/entry-route';
import type { PageLoad } from './$types';

export const load: PageLoad = async ({ params, url }) => {
	const meta = getExplainer(params.id);
	if (!meta) error(404, `No explainer "${params.id}"`);

	const loadComponent = explainerComponents[params.id];
	if (!loadComponent) error(404, `No component registered for "${params.id}"`);

	const mod = await loadComponent();
	const route = parseEntryRoute(url.searchParams.get(ENTRY_ROUTE_PARAM), meta);
	return { meta, component: mod.default, route, context: route ? contextLink(route) : null };
};
