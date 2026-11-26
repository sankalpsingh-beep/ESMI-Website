import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";

const routes = [
  ["/", "Sports Medicine & Arthroscopy in Bengaluru | ESMI", "Sports medicine, arthroscopy, regenerative therapies and rehabilitation in Banashankari, Bengaluru.", "<h1>Sports medicine for every body.</h1><p>Arthroscopic surgery, regenerative therapies and sports rehabilitation at Excelcare Hospital, Banashankari.</p>"],
  ["/about", "About ESMI | Excelcare Sports Medicine Institute", "About ESMI and the multidisciplinary sports medicine team at Excelcare Hospital, Banashankari.", "<h1>About ESMI</h1><p>Repair. Rejuvenate. Recover.</p>"],
  ["/team", "Sports Medicine Team | ESMI Bengaluru", "Meet the surgeons and sports physiotherapists at Excelcare Sports Medicine Institute.", "<h1>Meet the people behind your recovery.</h1>"],
  ["/contact", "Book a Consultation | ESMI Bengaluru", "Book a sports medicine consultation at Excelcare Hospital, Banashankari.", "<h1>Book a consultation</h1>"],
  ["/core-sports-medicine-surgery", "Sports Medicine Surgery | ESMI Bengaluru", "Arthroscopic and joint-preserving surgery for sports injuries.", "<h1>Sports Medicine Surgery</h1><p>Keyhole surgery for the knee, shoulder, hip, elbow and ankle.</p>"],
  ["/orthobiologics", "PRP & Regenerative Therapies Bengaluru | ESMI", "PRP, BMAC and regenerative therapies at Excelcare Hospital.", "<h1>Regenerative Therapies</h1>"],
  ["/rehabilitation", "Sports Physiotherapy & Rehabilitation Bengaluru | ESMI", "Sports physiotherapy and return-to-sport rehabilitation.", "<h1>Sports Rehabilitation</h1>"],
  ["/non-surgical-sports-medicine", "Non-Surgical Sports Medicine | ESMI Bengaluru", "Non-surgical sports injury care and rehabilitation.", "<h1>Non-Surgical Sports Medicine</h1>"],
  ["/privacy-policy", "Privacy Policy | ESMI Bengaluru", "How ESMI collects, uses and protects website enquiry information.", "<h1>Privacy Policy</h1>"],
  ["/terms", "Terms of Use | ESMI Bengaluru", "Website and medical information terms for Excelcare Sports Medicine Institute.", "<h1>Terms of Use</h1>"],
];

const sitemap = await readFile("public/sitemap.xml", "utf8").catch(() => "");
const sitemapMatches = [...sitemap.matchAll(/<loc>https:\/\/excelcare\.in([^<]+)<\/loc>/g)];
for (const match of sitemapMatches) {
  if (!routes.some(([route]) => route === match[1])) {
    routes.push([match[1], `${match[1].replaceAll("-", " ").replace(/\//g, " ").trim()} | ESMI`, "ESMI sports medicine, surgery, rehabilitation and athlete care in Bengaluru.", "<h1>ESMI Sports Medicine</h1>"]);
  }
}

const template = await readFile("dist/index.html", "utf8");
for (const [route, title, description, content] of routes) {
  let html = template
    .replace(/<title>[^<]*<\/title>/, `<title>${title}</title>`)
    .replace(/(<meta name="description" content=")[^"]*(")/, `$1${description}$2`)
    .replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${title}$2`)
    .replace(/(<meta property="og:description" content=")[^"]*(")/, `$1${description}$2`)
    .replace(/(<meta property="og:url" content=")[^"]*(")/, `$1https://excelcare.in${route}$2`)
    .replace(/(<div id="root"><\/div>)/, `$1\n<noscript><main>${content}</main></noscript>`);

  const canonical = `<link rel="canonical" href="https://excelcare.in${route}" />`;
  html = html.replace("</head>", `${canonical}\n</head>`);

  const output = route === "/" ? "dist/index.html" : join("dist", route);
  if (route === "/") {
    await writeFile(output, html);
  } else {
    await mkdir(output, { recursive: true });
    await writeFile(join(output, "index.html"), html);
  }
}

const redirectRules = [
  "/bangalore / 301",
  "/banglore / 301",
  "/bangaluru / 301",
  "/appointment /#appointment 301",
  ...routes
    .filter(([route]) => route !== "/")
    .map(([route]) => `${route} ${route.endsWith("/") ? route : `${route}/`} 200`),
  "/* /404.html 404",
];
await writeFile("dist/_redirects", redirectRules.join("\n"));
