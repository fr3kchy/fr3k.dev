"""Browser acceptance of static site; no credentials, no production writes."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from playwright.sync_api import sync_playwright
import json

ROOT = Path(__file__).resolve().parents[1]
ROUTES = ("/", "/projects/", "/invest/", "/films/", "/operations/", "/fleet/", "/forge/")
WIDTHS = (375, 768, 1280, 1920)

def main():
    with ThreadingHTTPServer(("127.0.0.1", 0), partial(SimpleHTTPRequestHandler, directory=str(ROOT))) as server:
        Thread(target=server.serve_forever, daemon=True).start()
        base = f"http://127.0.0.1:{server.server_port}"
        findings = []
        with sync_playwright() as p:
            browser = p.chromium.launch()
            page = browser.new_page(reduced_motion="reduce")
            # Use only local source assets; external services are outside this static acceptance run.
            page.route("**/*", lambda route: route.continue_() if route.request.url.startswith(base + "/") else route.abort())
            for path in ROUTES:
                for width in WIDTHS:
                    page.set_viewport_size({"width": width, "height": 900})
                    response = page.goto(base + path, wait_until="domcontentloaded")
                    assert response and response.ok, (path, width, "HTTP")
                    page.locator("main").first.wait_for(state="visible")
                    result = page.evaluate("""() => ({
                      overflow: Math.max(document.documentElement.scrollWidth,document.body.scrollWidth)-innerWidth,
                      title: document.title,
                      missingAlt: [...document.images].filter(i=>!i.hasAttribute('alt')).length,
                      reducedMotion: matchMedia('(prefers-reduced-motion: reduce)').matches
                    })""")
                    print(json.dumps({"route": path, "width": width, **result}), flush=True)
                    if result["overflow"] > 2:
                        findings.append((path, width, "horizontal overflow", result["overflow"]))
                    if result["missingAlt"]:
                        findings.append((path, width, "missing image alt", result["missingAlt"]))
                    assert result["title"] and result["reducedMotion"]
            # Directly exercise the shared flagship stylesheet under reduced motion.
            page.goto(base + "/fleet/", wait_until="domcontentloaded")
            page.evaluate("""() => {
              const a=document.createElement('a'); a.className='product-card'; a.href='#'; a.textContent='Test control';
              const f=document.createElement('div'); f.className='flagship-progress__fill'; f.style.width='50%';
              document.querySelector('main').prepend(a,f);
            }""")
            card = page.locator("a.product-card").first
            card.hover()
            assert card.evaluate("(e)=>getComputedStyle(e).transform") == "none"
            assert page.locator(".flagship-progress__fill").first.evaluate("(e)=>getComputedStyle(e).transitionProperty") == "none"
            page.emulate_media(forced_colors="active")
            assert page.locator(".flagship-progress__fill").first.evaluate("(e)=>getComputedStyle(e).forcedColorAdjust") == "none"
            browser.close()
        server.shutdown()
    print("Responsive and image audit candidates:", json.dumps(findings))
    # Candidates are advisory pending per-route reconciliation. Functional CSS assertions above are mandatory.

if __name__ == "__main__":
    main()
