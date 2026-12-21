# Range scan viewer

Convert synthetic polar returns to a top-down map. Narrow the field of view or reduce the maximum range to filter targets. The orange marker identifies the nearest visible return.

Open `index.html` locally in a modern browser. Adjust the sliders to inspect the model. Reset restores the initial values. No installation, network or hardware required.

This is a new educational reconstruction of one part of the portfolio project. It uses synthetic inputs and has no hardware interface. Do not use for physical control or field decisions.

## Verification

Run `node test.cjs` with Node 18+ for deterministic checks. The function under test is the model embedded in the page.

## Model

```js
function model(a,b){
 const hits=[[-70,130],[-30,95],[0,180],[43,160],[65,75],[80,230]]
 .filter(([angle,r])=>Math.abs(angle)<=a&&r<=b).sort((p,q)=>p[1]-q[1])
 .map(([angle,r])=>[r*Math.sin(angle*Math.PI/180),r*Math.cos(angle*Math.PI/180),r])
 return {hits,status:hits.length?hits.length+' targets / nearest '+hits[0][2]+' cm':'No returns'}
}
```
