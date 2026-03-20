import type { APIRoute } from 'astro';

export const prerender = false;

export const GET: APIRoute = async ({ redirect }) => {
    const clientId = import.meta.env.GITHUB_CLIENT_ID;
    if (!clientId) {
        return new Response('GITHUB_CLIENT_ID is not configured', { status: 500 });
    }

    const params = new URLSearchParams({
        client_id: clientId,
        scope: 'read:user',
    });

    return redirect(`https://github.com/login/oauth/authorize?${params}`);
};
