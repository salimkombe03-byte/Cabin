export default {
  async fetch(request, env) {
    // 1. CORS Preflight check (Crucial: without this, mobile apps block the request)
    if (request.method === "OPTIONS") {
      return new Response(null, {
        headers: {
          "Access-Control-Allow-Origin": "*",
          "Access-Control-Allow-Methods": "POST, OPTIONS",
          "Access-Control-Allow-Headers": "Content-Type",
        },
      });
    }

    // 2. Health check ping (Visiting the URL in a browser will print this)
    if (request.method !== "POST") {
      return new Response("Cabin Proxy is Awake 🌲", { status: 200 });
    }

    try {
      const { prompt } = await request.json();

      if (!prompt) {
        return new Response(JSON.stringify({ error: "No prompt text provided." }), {
          status: 400,
          headers: { "Content-Type": "application/json" }
        });
      }

      // 3. Grab your hidden key from Cloudflare's secure vault
      const apiKey = env.GEMINI_API_KEY;
      const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;

      const googleResponse = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }]
        })
      });

      const data = await googleResponse.json();
      const aiReply = data.candidates?.[0]?.content?.parts?.[0]?.text || "No response generated.";

      // 4. Ship the clean answer back to the phone
      return new Response(JSON.stringify({ reply: aiReply }), {
        headers: {
          "Content-Type": "application/json",
          "Access-Control-Allow-Origin": "*"
        }
      });

    } catch (err) {
      return new Response(JSON.stringify({ error: err.message }), { 
        status: 500,
        headers: { "Access-Control-Allow-Origin": "*" }
      });
    }
  }
};
