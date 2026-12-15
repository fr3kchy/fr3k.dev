#!/usr/bin/env node
import {readFileSync,writeFileSync} from 'node:fs';
import {dirname,join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {esc,metadata,navigation} from './site-layout.mjs';
const ROOT=join(dirname(fileURLToPath(import.meta.url)),'..');
const catalog=JSON.parse(readFileSync(join(ROOT,'data/flagships/catalog.json'),'utf8'));
const check=process.argv.includes('--check');
const output=(path,html)=>{const f=join(ROOT,path);if(check){if(readFileSync(f,'utf8')!==html)throw Error('Generated file differs: '+path)}else writeFileSync(f,html)};
const head=(path,title,desc)=>`<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#080514">
<title>${esc(title)}</title><meta name="description" content="${esc(desc)}">
${metadata(path,title,desc)}
<link rel="stylesheet" href="/assets/css/lab.css"><link rel="stylesheet" href="/assets/css/platform.css">
</head><body class="platform-page">${navigation(path)}
`;
const footer=`<footer id="contact" class="platform-footer"><div class="platform-shell footer-row"><div><p class="platform-label">FR3KD3V / FIELD LAB</p><h2>Build something real.</h2><p>Technical collaboration, pilots, partnerships and engineering opportunities.</p><a href="mailto:fr3k@fr3k.dev">fr3k@fr3k.dev</a></div><div class="footer-links"><a href="/projects/">Systems</a><a href="/films/">Films</a><a href="/invest/">Partner</a><a href="https://github.com/fr3k-d3v">GitHub / FR3KD3V</a><a href="https://github.com/fr3kchy">GitHub / research</a><a href="https://mcpintelligence.com.au">MCP Intelligence</a></div></div></footer></body></html>\n`;
const tile=(k,title,body,href,cta='Explore system')=>`<article class="platform-tile"><span class="platform-label">${k}</span><h3>${title}</h3><p>${body}</p><a href="${href}">${cta} ↗</a></article>`;
const layerColors=['#41ff99','#52bcff','#a880ff','#a880ff','#90ffcd'];
const layerRows=catalog.layers.map((l,i)=>`<a class="layer-row" href="/projects/#${esc(l.id)}" style="--layer:${layerColors[i]}"><span class="layer-id">0${i+1}</span><h3>${esc(l.name.split(' / ')[1])} ↗</h3><p>${esc(l.description)}</p></a>`).join('');
const home=head('/','FR3KD3V — Local AI & hardware field lab','Explore FR3K’s local AI experiments on Android, Linux and embedded boards. See test results, source code and original films.')+`
<main id="main-content">
<section class="cover platform-shell">
<div><p class="platform-label">Independent engineering lab / Australia</p>
<h1><strong>Local AI.</strong><br>Real hardware<span>.</span></h1>
<p class="lead">We build and test AI on phones, Linux machines and embedded boards. See what ran on each device, how we tested it and what’s still experimental.</p>
<div class="actions"><a class="platform-button primary" href="/projects/">Explore ${catalog.projects.length} systems ↗</a><a class="platform-button" href="#evidence">Test results ↓</a></div></div>
<div class="instrument">
<div class="scope"><img src="/assets/brand/fr3k-1742.webp" alt="FR3K Inferno" width="400" height="533"><canvas hidden aria-hidden="true"></canvas></div>
<div class="transport" hidden role="group" aria-label="Motion sculpture">
<button type="button" data-form="0" aria-pressed="true">Knot</button><button type="button" data-form="1" aria-pressed="false">FR3K</button><button type="button" data-form="2" aria-pressed="false">Wave</button><button type="button" data-play>Pause</button>
</div></div>
<script defer src="/assets/js/filament.js"></script>
</section>
<section id="systems" class="platform-section"><div class="platform-shell">
<div class="section-heading"><div><p class="platform-label">01 / Selected systems</p><h2>Inside the lab.</h2></div><a href="#platform">Browse by field ↓</a></div>
<div class="work-list">
<a href="/fleet/"><span>Linux</span><h3>FR3K Fleet</h3><p>Send a job to a remote machine and trace the result back to the command.</p></a>
<a href="/sentience/"><span>Android</span><h3>SENTIENCE</h3><p>A voice and vision assistant for Android. Integration testing is still open.</p></a>
<a href="/blackwave/"><span>Firmware</span><h3>BLACKWAV3</h3><p>Explore firmware builds, device identity and update support by board.</p></a>
</div></div></section>
<section id="evidence" class="platform-section"><div class="platform-shell"><div class="section-heading"><div><p class="platform-label">02 / EVIDENCE</p><h2>What the tests showed.</h2></div><a href="/research-control/">Research protocol ↗</a></div>
<div class="platform-grid">
${tile('VERIFIED / 01 DEC 2026','Gateway and remote command','Fleet ran a remote Linux job and returned exit code 0. The agent reported eight worker slots; simultaneous execution was not tested.','/fleet/','Read the proof ledger')}
${tile('HISTORICAL / SCOPED','Mobile image generation','An Android phone generated a 512 × 512 image. Inspect the render and settings. The full Forge interface still needs separate testing.','/forge/#field-example','Inspect render evidence')}
${tile('SOURCE REPORT / 21 NOV 2026','Local AI in a shared world','Public FR3KCRAFT records two joined clients and a real in-game model response. The website audit did not repeat this run.','/craft/','Inspect source record')}
</div></div></section>
<section id="platform" class="platform-section"><div class="platform-shell"><div class="section-heading"><div><p class="platform-label">03 / Directory</p><h2>Browse by field.</h2></div><a href="/projects/">Search all systems ↗</a></div><div class="layer-stack">${layerRows}</div></div></section>
<section id="media" class="platform-section"><div class="platform-shell"><div class="section-heading"><div><p class="platform-label">04 / MOTION</p><h2>Films from the lab.</h2></div><a href="/films/">Open all 17 films ↗</a></div><div class="platform-grid two">
<article class="platform-tile"><img src="/assets/brand/fr3k-1743.webp" alt="FR3K original motion identity artwork" width="540" height="720" loading="lazy" style="width:100%;height:200px;object-fit:cover;border-radius:4px"><h3>Original two-minute films</h3><p>Seventeen recovered original masters, organised by system. Creative motion footage is not proof of hardware performance.</p><a href="/films/">Enter the film vault ↗</a></article>
<article class="platform-tile"><img src="/assets/home/reel-poster.webp" alt="FR3K media reel poster" loading="lazy" style="width:100%;height:200px;object-fit:cover;border-radius:4px"><h3>Shorts, launch films and campaigns</h3><p>Product storytelling, original media, BLACKWAV3 campaigns and visual experiments.</p><a href="/media">Browse the media library ↗</a></article></div></div></section>
<section class="platform-section" id="developers"><div class="platform-shell"><div class="section-heading"><div><p class="platform-label">05 / GITHUB</p><h2>Source code & benchmarks.</h2></div><a href="https://github.com/fr3k-d3v">GitHub ↗</a></div><div class="platform-grid">
${tile('PUBLIC REPOSITORY','Research control','Engineering protocols, experiment records and connection-layer architecture.','https://github.com/fr3k-d3v/fr3k-research-control','View source')}
${tile('PUBLIC REPOSITORY','FR3KCRAFT','Free multiplayer onboarding and dated AI interaction evidence.','https://github.com/fr3k-d3v/fr3kcraft','View source')}
${tile('PUBLIC REPOSITORY','FR3K HUD','Mobile control-surface development and capability-aware interface work.','https://github.com/fr3k-d3v/fr3k-hud','View source')}
${tile('PUBLIC REPOSITORY','Fleet research adapters','Hermes Fleet control integration research.','https://github.com/fr3kchy/hermes-fleet-control','View source')}
${tile('PUBLIC REPOSITORY','Local model benchmarks','Qwen benchmark experiments and reproducibility notes.','https://github.com/fr3kchy/qwen36-bench','View source')}
${tile('PUBLIC REPOSITORY','Agent evaluation','Trajectory replay and agent evaluation examples.','https://github.com/fr3kchy/trajectory-replay-demo','View source')}
</div></div></section>
<section id="about" class="platform-section"><div class="platform-shell"><p class="platform-label">06 / Work with FR3K</p><h2>Can you trust your AI workflow?</h2><p class="lead">The Workflow Reliability Sprint maps one workflow, tests it against ten repeatable checks and identifies which failures to fix first.</p><div class="actions"><a class="platform-button primary" href="/workflow-reliability/">See the sprint ↗</a><a class="platform-button" href="/invest/">Partnerships & pilots ↗</a></div></div></section>
</main>`+footer;
output('index.html',home);
const partner=head('/invest/','Partner with FR3K — pilots, research and engineering','Partner with FR3K: evidence-led technical pilots, local AI, managed fleet coordination and hardware research. Commercial proposals are distinct from deployed capabilities.')+`
<main id="main-content"><section class="platform-hero platform-shell"><div><p class="platform-label">FR3K / PARTNERSHIPS & COMMERCIALISATION</p><h1>Prove the system.<span>Then scale it.</span></h1><p class="lead">FR3K is building a local-first AI and hardware platform with independent modules, an authoritative control plane and evidence-led acceptance. We seek technically serious design partners, engineering collaborators and opportunities to validate practical outcomes.</p><div class="actions"><a class="platform-button primary" href="mailto:fr3k@fr3k.dev?subject=FR3K%20pilot%20discussion">Discuss a pilot</a><a class="platform-button" href="/projects/">Inspect the systems</a></div></div><figure class="hero-art"><img src="/assets/brand/fr3k-1744.webp" width="540" height="720" alt="Original FR3K motion identity artwork"><figcaption>FR3K / CREATIVE IDENTITY · CONCEPT ART</figcaption></figure></section>
<section id="milestone" class="platform-section"><div class="platform-shell"><p class="platform-label">01 / FIRST COMMERCIAL MILESTONE</p><h2>A bounded paid design-partner pilot.</h2><p class="lead">Start with one problem, one accountable operator and measurable postconditions. Establish the baseline, define permissions, run the pilot and record both success and failure. No claim of contracted revenue or customer traction is made here.</p><div class="platform-grid">
${tile('PILOT / CONTROL','Governed remote operations','A bounded device-management workflow with explicit authority and a terminal receipt.','/fleet/')}
${tile('PILOT / EDGE','Local AI and hardware','Measure a target device or model against baseline performance, power, compatibility and safety.','/mobile-ai/')}
${tile('PILOT / APPLIED','Operational workflow','A human-reviewed workflow from a source record through approval and evidence-backed handoff.','/operations/')}
</div></div></section>
<section class="platform-section"><div class="platform-shell"><p class="platform-label">02 / BUSINESS MODEL HYPOTHESES</p><h2>Useful locally. Valuable when coordinated.</h2><div class="platform-grid two">
<article class="platform-tile"><h3>Local and self-hosted core</h3><p>Keep practical local functionality genuinely useful and free where licensing and implementation permit. No mandatory hosted dependency for the core.</p></article>
<article class="platform-tile"><h3>Hosted coordination</h3><p>Optional subscriptions for managed execution, shared coordination, collaboration, evidence retention and operational support.</p></article>
<article class="platform-tile"><h3>Engineering services</h3><p>Device integration, local AI optimisation, evaluation harnesses and custom deployments with explicit scope, acceptance and handoff.</p></article>
<article class="platform-tile"><h3>Metered resources</h3><p>Where real compute, inference, storage or external provider costs occur, expose limits and measure actual consumption.</p></article>
</div><p class="field-note" style="margin-top:1rem">These are proposed commercial mechanisms, not published pricing, forecasts, financial returns or committed contracts.</p></div></section>
<section class="platform-section"><div class="platform-shell"><p class="platform-label">03 / TECHNICAL DILIGENCE</p><h2>Evidence before scale.</h2><div class="platform-grid">
${tile('ARCHITECTURE','Single execution authority','Stable job IDs, scoped authority, isolated workers and recorded terminal states.','/fleet/')}
${tile('VALIDATION','Reproducible research','Explicit baselines, documented tests, limitations and negative findings.','/research-control/')}
${tile('PRODUCT REGISTER','Modular delivery','Every system has an implementation status and next acceptance gate.','/projects/')}
</div><div class="actions"><a class="platform-button primary" href="mailto:fr3k@fr3k.dev?subject=FR3K%20technical%20partnership">Contact FR3K ↗</a></div></div></section></main>`+footer;
output('invest/index.html',partner);
console.log((check?'Checked':'Rendered')+' homepage and partnership page');