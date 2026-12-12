import { json } from '@sveltejs/kit';
import { explainers } from '$lib/data/explainers';
import type { RequestHandler } from './$types';

/*
 * How many explainers there are, for the Gallery room card on Jason's core
 * site, which lives in another repo and would otherwise carry a number typed
 * by hand. Built with the site, so it changes when an explainer is added.
 */
export const prerender = true;

export const GET: RequestHandler = () => json({ explainers: explainers.length });
