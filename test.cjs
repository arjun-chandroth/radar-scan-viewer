function model(a,b){
 const hits=[[-70,130],[-30,95],[0,180],[43,160],[65,75],[80,230]]
 .filter(([angle,r])=>Math.abs(angle)<=a&&r<=b).sort((p,q)=>p[1]-q[1])
 .map(([angle,r])=>[r*Math.sin(angle*Math.PI/180),r*Math.cos(angle*Math.PI/180),r])
 return {hits,status:hits.length?hits.length+' targets / nearest '+hits[0][2]+' cm':'No returns'}
}
const assert=require("node:assert/strict");
assert.equal(model(90,250).hits.length,6);assert.equal(model(0,180).hits[0][1],180);assert.equal(model(40,20).hits.length,0)