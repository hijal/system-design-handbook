import type { RequestHandler } from './$types';

export const GET: RequestHandler = ({ url }) => {
	const isPreview = url.hostname.endsWith('.workers.dev');
	if (isPreview)
		return new Response(['User-agent: *', 'Disallow: /', ''].join('\n'), {
			headers: {
				'content-type': 'text/plain; charset=utf-8',
				'cache-control': 'public, max-age=3600',
				'x-robots-tag': 'noindex'
			}
		});
	return new Response(
		['User-agent: *', 'Disallow:', '', `Sitemap: ${url.origin}/sitemap.xml`, ''].join('\n'),
		{
			headers: {
				'content-type': 'text/plain; charset=utf-8',
				'cache-control': 'public, max-age=3600'
			}
		}
	);
};
