export default async (req, context) => {
  if (req.method === "OPTIONS") {
    return new Response("OK", {
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "POST, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type"
      }
    });
  }

  if (req.method !== "POST") {
    return new Response("Method Not Allowed", { status: 405 });
  }

  try {
    const data = await req.json();
    const country = context.geo?.country?.name || "Unknown";

    // Print a clean JSON line directly to Netlify's built-in logs
    console.log(
      JSON.stringify({
        time: new Date().toISOString(),
        page: data.url,
        referrer: data.ref || "Direct",
        country: country
      })
    );

    return new Response(JSON.stringify({ tracked: true }), {
      status: 200,
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*"
      }
    });
  } catch (err) {
    return new Response("Bad Request", { status: 400 });
  }
};
