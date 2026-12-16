const notice = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Website Update | Shirley Publishing House</title>
  <style>
    :root { color-scheme: light; font-family: system-ui, sans-serif; }
    body {
      margin: 0;
      min-height: 100vh;
      min-height: 100svh;
      display: grid;
      place-items: center;
      background: #f1f5fa;
      color: #061d42;
    }
    main {
      box-sizing: border-box;
      width: min(38rem, calc(100% - 2rem));
      padding: clamp(1.5rem, 6vw, 3rem);
      border: 1px solid #c9d5e5;
      border-top: 5px solid #061d42;
      border-radius: 0.75rem;
      background: #fff;
    }
    h1 { margin: 0.5rem 0 1rem; font-size: clamp(1.75rem, 5vw, 2.5rem); line-height: 1.15; }
    p { margin: 0 0 1rem; line-height: 1.6; }
    p:last-child { margin-bottom: 0; }
    a { color: #174c7b; overflow-wrap: anywhere; }
  </style>
</head>
<body>
  <main>
    <p><strong>Shirley Publishing House</strong></p>
    <h1>Our website is currently being updated</h1>
    <p>Please check back later. Thank you for your patience.</p>
    <p>For inquiries, email <a href="mailto:shirleypublishinghouse@gmail.com">shirleypublishinghouse@gmail.com</a>.</p>
  </main>
</body>
</html>`;

export default function maintenance(request) {
  const url = new URL(request.url);
  if (url.pathname === "/repository" && url.searchParams.get("isbn") === "9786214733729" &&
      ["GET", "HEAD"].includes(request.method)) {
    return new Response(request.method === "HEAD" ? null : `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="canonical" href="https://shirleypublishinghouse.com/repository?isbn=9786214733729"><title>CONVERTING BI TO DECI ; DECI TO BI (A Comprehensive Approach in Dealing with Mathematical and Computer Number System) | Shirley Publishing House</title><style>*{box-sizing:border-box}body{background:#f1f5fa;color:#061d42;font:16px/1.5 system-ui;margin:0}main{max-width:1000px;margin:4vh auto;background:white;display:grid;grid-template-columns:34% 1fr;border-radius:18px;overflow:hidden}aside{padding:32px;background:#061d42;color:white;text-align:center;font-weight:bold}img{display:block;width:100%;max-width:300px;margin:28px auto;box-shadow:0 14px 30px #0005}article{padding:clamp(20px,4vw,44px)}strong,dt{color:#93233b;font-size:14px}h1{font:700 clamp(22px,3vw,30px)/1.23 Georgia}dl{display:grid;grid-template-columns:1fr 1fr;gap:14px;padding:16px 0;border-top:1px solid #ddd}dd{margin:0}a{display:inline-block;background:#93233b;color:white;padding:12px 18px;border-radius:8px;text-decoration:none}@media(max-width:700px){main{display:block;margin:0}aside{padding:16px}img{width:146px;margin:12px auto}dl{grid-template-columns:1fr}}</style><main><aside>Shirley Publishing House<img src="/assets/covers/9786214733729-converting-bi-to-deci-deci-to-bi-a-comprehens.webp" alt="Book cover"></aside><article><strong>Textbook / Educational Material</strong><h1>CONVERTING BI TO DECI ; DECI TO BI (A Comprehensive Approach in Dealing with Mathematical and Computer Number System)</h1><p>By Bee Jay C. Jimenez, Zenaida O. Delos Santos, Marcel Arden L. Echanez, Christian Moises V. De Vera</p><dl><div><dt>Subject Classification</dt><dd>Mathematics & Statistics</dd></div><div><dt>ISBN</dt><dd>978-621-473-372-9</dd></div><div><dt>Publisher</dt><dd>Shirley Publishing House</dd></div><div><dt>Publication Date</dt><dd>May 19, 2026</dd></div><div><dt>Edition</dt><dd>First Edition</dd></div><div><dt>Language</dt><dd>English</dd></div><div><dt>Format</dt><dd>Softbound/Paperback</dd></div><div><dt>Category</dt><dd>Textbook / educational materials</dd></div></dl><a href="mailto:shirleypublishinghouse@gmail.com?subject=ISBN%20978-621-473-372-9">Inquire About This Publication</a></article></main></html>`, {
      headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" }
    });
  }
  return new Response(request.method === "HEAD" ? null : notice, {
    status: 503,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-store",
      "Retry-After": "3600",
    },
  });
}

export const config = {
  path: "/*",
  excludedPath: ["/admin", "/admin/*", "/.netlify/identity", "/.netlify/identity/*", "/.netlify/git", "/.netlify/git/*", "/robots.txt", "/assets/covers/9786214733729-converting-bi-to-deci-deci-to-bi-a-comprehens.webp"],
};
