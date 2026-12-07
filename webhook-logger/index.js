// Workers load the fetch handler from the default export.
export default {
  fetch: async (request) => {
    const text = await request.text();

    console.log({
      method: request.method,
      url: request.url,
      headers: Object.fromEntries(request.headers),
      body: parseJson(text),
    });

    return new Response(null, { status: 200 });
  },
};

const parseJson = (text) => {
  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
};
