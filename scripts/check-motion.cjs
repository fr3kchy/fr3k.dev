const {chromium} = require('playwright');
const assert = require('node:assert/strict');
const url='http://127.0.0.1:8765/';
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH});
 try{
 for(const width of [375,320,768,1440]){
  const p=await b.newPage({viewport:{width,height:812}});
  const errors=[];p.on('pageerror',e=>errors.push(e.message));
  await p.addInitScript(()=>new PerformanceObserver(l=>window.lcp=l.getEntries().at(-1).startTime).observe({type:'largest-contentful-paint',buffered:true}));
  await p.goto(url);await p.waitForTimeout(700);
  console.log(width,await p.evaluate(()=>[window.lcp,document.querySelector('.primary').getBoundingClientRect().top,document.documentElement.scrollWidth]));
  const click=name=>p.getByRole('button',{name,exact:true}).click({timeout:3000});
  const image=()=>p.locator('canvas').evaluate(c=>c.toDataURL());
  const changes=async()=>{const start=await image();await p.waitForTimeout(200);return start!==await image()};
  assert(await changes());await click('Pause');assert(!await changes());
  const forms=new Set();
  for(const name of ['Knot','FR3K','Wave']){
   await click(name);forms.add(await image());
   if(process.env.SHOTS)await p.screenshot({path:`${process.env.SHOTS}/${width}-${name}.png`});
  }
  assert.equal(forms.size,3);await click('Play');assert(await changes());
  await p.evaluate(()=>scrollTo(0,document.body.scrollHeight));await p.waitForTimeout(500);assert(!await changes());
  await p.evaluate(()=>scrollTo(0,0));await p.waitForTimeout(500);assert(await changes());
  await p.emulateMedia({reducedMotion:'reduce'});await p.waitForTimeout(120);assert(!await changes());
  assert.deepEqual(errors,[]);await p.close();
 }
 const p=await b.newPage({javaScriptEnabled:false});await p.goto(url);assert(await p.getByAltText('FR3K Inferno').isVisible());assert.equal(await p.getByRole('group',{name:'Motion sculpture'}).count(),0);
 console.log('Motion, pause, presets, viewport, reduced motion, no-JS fallback passed');
 }finally{await b.close()}
})();
