import { describe, expect, it } from 'vitest';
import { GET } from './+server';

type Event = Parameters<typeof GET>[0];

function request(origin: string) {
	return GET({ url: new URL(`${origin}/robots.txt`) } as unknown as Event) as Response;
}

describe('robots.txt', () => {
	it('allows crawling and advertises the sitemap on production origins', async () => {
		const res = request('https://recall.hijal.dev');
		expect(res.headers.get('x-robots-tag')).toBeNull();
		expect(await res.text()).toBe(
			'User-agent: *\nDisallow:\n\nSitemap: https://recall.hijal.dev/sitemap.xml\n'
		);
	});

	it('blocks crawling on workers.dev preview deployments', async () => {
		const res = request('https://pr-4-system-design.hijal.workers.dev');
		expect(res.headers.get('x-robots-tag')).toBe('noindex');
		expect(await res.text()).toBe('User-agent: *\nDisallow: /\n');
	});
});
