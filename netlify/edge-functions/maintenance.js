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
  excludedPath: ["/admin", "/admin/*", "/.netlify/identity", "/.netlify/identity/*", "/.netlify/git", "/.netlify/git/*", "/robots.txt"],
};
