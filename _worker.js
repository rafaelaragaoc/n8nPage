export default {
  async fetch(request) {
    const url = new URL(request.url);

    // IP da sua EC2 + porta 5679
    const targetUrl = `http://18.189.26.210.rawdns.cloudflare.com:5679${url.pathname}${url.search}`;

    const modifiedRequest = new Request(targetUrl, {
      method: request.method,
      headers: request.headers,
      body: request.body,
      redirect: 'follow'
    });

    try {
      const response = await fetch(modifiedRequest);

      return new Response(response.body, {
        status: response.status,
        statusText: response.statusText,
        headers: response.headers
      });
    } catch (error) {
      return new Response('Erro ao conectar com servidor', { 
        status: 502 
      });
    }
  }
};
