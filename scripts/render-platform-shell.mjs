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
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#07110d">
<title>${esc(title)}</title><meta name="description" content="${esc(desc)}">
${metadata(path,title,desc)}
<link rel="stylesheet" href="/assets/css/lab.css"><link rel="stylesheet" href="/assets/css/platform.css">
</head><body class="platform-page">${navigation(path)}
`;
const footer=`<footer id="contact" class="platform-footer"><div class="platform-shell footer-row"><div><p class="platform-label">FR3KD3V / FIELD LAB</p><h2>Build something real.</h2><p>Technical collaboration, pilots, partnerships and engineering opportunities.</p><a href="mailto:fr3k@fr3k.dev">fr3k@fr3k.dev</a></div><div class="footer-links"><a href="/projects/">Systems</a><a href="/films/">Films</a><a href="/invest/">Partner</a><a href="https://github.com/fr3k-d3v">GitHub / FR3KD3V</a><a href="https://github.com/fr3kchy">GitHub / research</a><a href="https://mcpintelligence.com.au">MCP Intelligence</a></div></div></footer></body></html>\n`;
const tile=(k,title,body,href,cta='Explore system')=>`<article class="platform-tile"><span class="platform-label">${k}</span><h3>${title}</h3><p>${body}</p><a href="${href}">${cta} ↗</a></article>`;
const layerColors=['#82ffac','#4ad9ff','#bdabff','#ffaf68','#d1e584'];
const layerRows=catalog.layers.map((l,i)=>`<a class="layer-row" href="/projects/#${esc(l.id)}" style="--layer:${layerColors[i]}"><span class="layer-id">0${i+1}</span><h3>${esc(l.name.split(' / ')[1])} ↗</h3><p>${esc(l.description)}</p></a>`).join('');
const home=head('/','FR3KD3V — Intelligence that touches reality','FR3K is an evidence-driven AI and hardware engineering platform: one governed control plane, local intelligence, edge devices, creative systems and real-world evidence.')+`
<main id="main-content">
<section class="platform-hero platform-shell">
<div><p class="platform-label">AUSTRALIAN INDEPENDENT AI + HARDWARE FIELD LAB</p><h1>Intelligence that <span>touches reality.</span></h1>
<p class="lead">Connect machines. Measure reality. Delegate work. Verify results. FR3K brings local AI, mobile computing, firmware, creative systems and autonomous-agent research together under one governed execution architecture.</p>
<div class="actions"><a class="platform-button primary" href="/projects/">Explore ${catalog.projects.length} systems ↗</a><a class="platform-button" href="/fleet/">Meet Fleet</a><a class="platform-button" href="#evidence">Inspect evidence</a></div>
<p class="field-note" style="margin-top:1.5rem">Local-first. Human-governed. Evidence before claims. Not every research candidate is a released product.</p></div>
<figure class="hero-art"><img src="/assets/brand/fr3k-1742.webp" alt="FR3K inferno emblem from the original motion collection" width="540" height="720" fetchpriority="high"><figcaption>FR3K / ORIGINAL MOTION IDENTITY<br>CREATIVE ARTWORK · NOT HARDWARE EVIDENCE</figcaption></figure>
</section>
<div class="platform-shell"><div class="signal-strip" aria-label="Dated engineering highlights"><div><span class="platform-label">01 / verified execution</span><strong>ChatGPT → Fleet</strong><small>Remote Linux job, exit 0 · 1 Dec 2026</small></div><div><span class="platform-label">02 / reported capacity</span><strong>8 worker slots</strong><small>Live agent capability report · not a concurrency benchmark</small></div><div><span class="platform-label">03 / measured mobile render</span><strong>512 × 512</strong><small>Historical Nightmare image-generation evidence · see AI Forge</small></div></div></div>
<section id="platform" class="platform-section"><div class="platform-shell"><div class="section-heading"><div><p class="platform-label">ARCHITECTURE / 01</p><h2>One platform. Five layers.</h2></div><a href="/projects/">Full system register ↗</a></div><p class="lead">Independent modules remain useful on their own. Fleet coordinates authorized work; workers and specialist agents never become competing execution authorities.</p><div class="layer-stack">${layerRows}</div></div></section>
<section id="systems" class="platform-section"><div class="platform-shell"><div class="section-heading"><div><p class="platform-label">PRODUCTS / 02</p><h2>From the pocket to the field.</h2></div><a href="/projects/">All systems ↗</a></div><div class="platform-grid">
${tile('CONTROL PLANE','FR3K Fleet','Discover machines, delegate bounded jobs and return terminal evidence through MCP.','/fleet/')}
${tile('EDGE INTELLIGENCE','FR3K SENTIENCE','Android-first persistent voice, vision, characters, local intelligence and governed actions. Integration candidate.','/sentience/')}
${tile('HARDWARE FABRIC','BLACKWAV3','Firmware, embedded device identity, field communications, board-specific builds and controlled OTA.','/blackwave/')}
${tile('LOCAL AI','Mobile AI','REDMAGIC experiments in accelerated inference, mobile sensing, speech and generation.','/mobile-ai/')}
${tile('CREATION','Character Studio + Overlay','Editable 3D characters, animation, reusable asset packs and portable transparent media.','/character-studio/')}
${tile('MULTI-AGENT RESEARCH','Digital Pantheon','Bounded specialist workflows with paired review; execution authority stays with Fleet.','/pantheon/')}
${tile('GENERATION','AI Forge','Inspect a measured Android image-generation run and the separate Forge interface acceptance gate.','/forge/','Inspect the measured render')}
${tile('INTERACTIVE WORLDS','FR3KCRAFT','Local model-backed interaction in a shared free multiplayer world; historical evidence recorded.','/craft/')}
${tile('APPLIED SYSTEMS','FR3K Operations','Human-governed workflows for people, projects and financial preparation.','/operations/')}
</div></div></section>
<section id="evidence" class="platform-section"><div class="platform-shell"><div class="section-heading"><div><p class="platform-label">INSTRUMENTATION / 03</p><h2>Show the receipts.</h2></div><a href="/research-control/">Research protocol ↗</a></div>
<p class="lead">Every claim needs a scope, timestamp and evidence. A heartbeat is not progress. A commit is not deployment. A simulation is not hardware verification.</p>
<div class="platform-loop" aria-label="FR3K engineering cycle"><span>OBSERVE</span><i>→</i><span>VERIFY</span><i>→</i><span>RECONCILE</span><i>→</i><span>IMPROVE</span><i>→</i><span>TEST</span><i>→</i><span>RECORD</span></div>
<div class="platform-grid">
${tile('VERIFIED / 01 DEC','Gateway and remote command','Authenticated Fleet inventory, capability discovery and remote command execution returned real results. Health and readiness both returned HTTP 200.','/fleet/','Read the proof ledger')}
${tile('HISTORICAL / SCOPED','Mobile image generation','The original render and parameters are preserved. It is not evidence that the entire creative interface is released.','/forge/#field-example','Inspect render evidence')}
${tile('SOURCE-REPORTED / 21 NOV','Local AI in a shared world','Public FR3KCRAFT records two joined clients and a real in-game model response. The website audit did not repeat this run.','/craft/','Inspect source record')}
</div><p class="field-note" style="margin-top:1rem">Known gates: fresh-client pairing and persistent session approvals; concurrency benchmarking; physical embedded dispatch and OTA; unified SENTIENCE acceptance. Private device inventories and credentials stay private.</p></div></section>
<section class="platform-section"><div class="platform-shell"><div class="section-heading"><div><p class="platform-label">ENGINEERING SCOPE / 04</p><h2>What the lab works on.</h2></div></div><div class="platform-grid">
${tile('EDGE','Embedded systems','ESP32-class wearables and boards, K230-class vision devices, Linux and Android nodes. Target support is board-specific.','/blackwave/')}
${tile('AI','Inference and speech','Quantized local models, GPU acceleration, model evaluation, voice pipelines and hybrid local/remote compute.','/fr3kc0d3r/')}
${tile('RESEARCH','Reverse engineering','Evidence-preserving file inspection, Android and native binary analysis, compatible upstream reuse and reproducible experiments.','/reverse-engineering/')}
${tile('AGENT SYSTEMS','Delegation and memory','Bounded work, independent review, retrieval, evidence records and explicit operator authority.','/research-control/')}
${tile('MEDIA','Motion and generation','Original character workflows, image/video experiments, transparent overlays and content provenance.','/overlay/')}
${tile('FIELD OPERATIONS','Sensors and interfaces','Permission-aware HUDs, field instrumentation, networking and remote device operations.','/fieldops/')}
</div></div></section>
<section id="media" class="platform-section"><div class="platform-shell"><div class="section-heading"><div><p class="platform-label">MOTION ARCHIVE / 05</p><h2>Engineering meets visual identity.</h2></div><a href="/films/">Open all 17 films ↗</a></div><div class="platform-grid two">
<article class="platform-tile"><img src="/assets/brand/fr3k-1743.webp" alt="FR3K original motion identity artwork" width="540" height="720" loading="lazy" style="width:100%;height:200px;object-fit:cover;border-radius:4px"><h3>Original two-minute films</h3><p>Seventeen recovered original masters, organised by system. Creative motion footage is not proof of hardware performance.</p><a href="/films/">Enter the film vault ↗</a></article>
<article class="platform-tile"><img src="/assets/home/reel-poster.webp" alt="FR3K media reel poster" loading="lazy" style="width:100%;height:200px;object-fit:cover;border-radius:4px"><h3>Shorts, launch films and campaigns</h3><p>Product storytelling, original media, BLACKWAV3 campaigns and visual experiments.</p><a href="/media">Browse the media library ↗</a></article></div></div></section>
<section class="platform-section" id="developers"><div class="platform-shell"><div class="section-heading"><div><p class="platform-label">PUBLIC SOURCE / 06</p><h2>Inspect the work.</h2></div><a href="https://github.com/fr3k-d3v">GitHub ↗</a></div><div class="platform-grid">
${tile('PUBLIC REPOSITORY','Research control','Engineering protocols, experiment records and connection-layer architecture.','https://github.com/fr3k-d3v/fr3k-research-control','View source')}
${tile('PUBLIC REPOSITORY','FR3KCRAFT','Free multiplayer onboarding and dated AI interaction evidence.','https://github.com/fr3k-d3v/fr3kcraft','View source')}
${tile('PUBLIC REPOSITORY','FR3K HUD','Mobile control-surface development and capability-aware interface work.','https://github.com/fr3k-d3v/fr3k-hud','View source')}
${tile('PUBLIC REPOSITORY','Fleet research adapters','Hermes Fleet control integration research.','https://github.com/fr3kchy/hermes-fleet-control','View source')}
${tile('PUBLIC REPOSITORY','Local model benchmarks','Qwen benchmark experiments and reproducibility notes.','https://github.com/fr3kchy/qwen36-bench','View source')}
${tile('PUBLIC REPOSITORY','Agent evaluation','Trajectory replay and agent evaluation examples.','https://github.com/fr3kchy/trajectory-replay-demo','View source')}
</div></div></section>
<section id="about" class="platform-section"><div class="platform-shell"><p class="platform-label">FR3KD3V / MCP INTELLIGENCE</p><h2>Built for operators, builders and researchers.</h2><p class="lead">An independent Australian engineering lab working across hardware, software, agent systems and applied AI. The goal is a genuinely useful local/self-hosted core, with optional hosted coordination and managed engineering services.</p><div class="actions"><a class="platform-button primary" href="/invest/">Explore partnership and pilots ↗</a><a class="platform-button" href="#contact">Contact the lab</a></div></div></section>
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
