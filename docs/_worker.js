// Keep shared gifts and checkout return URLs out of search results.
export default {
  async fetch(request, env) {
    const response = await env.ASSETS.fetch(request);
    const url = new URL(request.url);
    if (['card', 'order', 'cancel'].some(key => url.searchParams.has(key))) {
      const privatePage = new Response(response.body, response);
      privatePage.headers.set('X-Robots-Tag', 'noindex, nofollow');
      return privatePage;
    }
    return response;
  },
};
