// Next haalt de slash achter het domein weg; de oude site had https://vvkanaalreiniging.nl/ als canonical op home.
import { readFileSync, writeFileSync } from "node:fs";
const fixes = {
  "out/index.html": ['rel="canonical" href="https://vvkanaalreiniging.nl"', 'rel="canonical" href="https://vvkanaalreiniging.nl/"'],
  "out/index.txt": ['"rel":"canonical","href":"https://vvkanaalreiniging.nl"', '"rel":"canonical","href":"https://vvkanaalreiniging.nl/"'],
};
for (const [f, [a, b]] of Object.entries(fixes)) writeFileSync(f, readFileSync(f, "utf8").replaceAll(a, b));

// Doorverwijzingen ook zonder JavaScript en zonder _redirects (bijv. GitHub Pages): meta refresh.
const redirects = { "out/afspraak.html": "/contact#contactopties", "out/werk-in-beeld.html": "/#resultaten" };
for (const [f, to] of Object.entries(redirects)) {
  const s = readFileSync(f, "utf8");
  if (!s.includes('http-equiv="refresh"')) writeFileSync(f, s.replace("<head>", `<head><meta http-equiv="refresh" content="0;url=${to}"/>`));
}
