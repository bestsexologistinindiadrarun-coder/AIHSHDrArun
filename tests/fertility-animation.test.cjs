const test = require('node:test');
const assert = require('node:assert/strict');
const guide = require('../fertility-animation.js');
const fs = require('node:fs');
const path = require('node:path');

test('paused playback preserves its chapter and time', () => {
  const state={stage:4,time:3.5,playing:false,ended:false};
  assert.deepEqual(guide.advance(state,0.1),state);
});
test('playback advances chapters and stops at the final scene', () => {
  let s={stage:0,time:0,playing:true,ended:false};
  for(let i=0;i<2000;i++)s=guide.advance(s,0.1);
  assert.equal(s.stage,9);assert.equal(s.time,14);assert.equal(s.playing,false);assert.equal(s.ended,true);
});
test('background elapsed time cannot skip chapters', () => {
  const s=guide.advance({stage:2,time:1,playing:true,ended:false},100);
  assert.equal(s.stage,2);assert.equal(s.time,1.15);
});
test('all chapters render finite responsive SVG, including NOA patterns', () => {
  for(const w of [280,320,480,600,900])for(let i=0;i<guide.chapters.length;i++)for(const t of [0,7,14]){
    const s=guide.renderScene(i,t,w);
    assert.match(s,new RegExp(`viewBox="0 0 ${w} `));assert.doesNotMatch(s,/NaN|Infinity|undefined/);
  }
  const patterns=Object.keys(guide.patterns).map(p=>guide.renderScene(2,5,340,p));
  assert.equal(new Set(patterns).size,3);
});
test('every site header exposes the hub without injecting animation into the homepage', () => {
  const root=path.resolve(__dirname,'..');
  for(const file of fs.readdirSync(root).filter(f=>f.endsWith('.html'))){
    const html=fs.readFileSync(path.join(root,file),'utf8');
    const nav=html.match(/<nav class="main-nav"[\s\S]*?<\/nav>/)[0];
    assert.equal((nav.match(/href="animations.html"/g)||[]).length,1,file);
  }
  const home=fs.readFileSync(path.join(root,'index.html'),'utf8');
  assert.doesNotMatch(home,/src="(?:fertility-animation|sexual-response)\.js|id="fertility-guide"/);
});
test('clinical transcript and chapter controls are present without JavaScript', () => {
  const html=fs.readFileSync(path.resolve(__dirname,'../sperm-health-animation.html'),'utf8');
  for(const [i,c] of guide.chapters.entries()){
    assert.ok(html.includes(`data-chapter="${i}"`));
    assert.ok(html.includes(c.label));
  }
  assert.match(html,/not a dividing line between fertile and infertile/);
  assert.match(html,/Read the complete guide/);
});
