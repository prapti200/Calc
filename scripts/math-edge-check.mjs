// Standalone numerical regression cases; run with node scripts/math-edge-check.mjs.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const read = f => fs.readFileSync(new URL('../' + f, import.meta.url), 'utf8');
const source = read('public/js/math-calcs.js');
assert.equal(source,read('js/math-calcs.js'),'Public and development math engines differ');
const fields = new Map();
function getElementById(id) {
  if (!fields.has(id)) fields.set(id, { value:'', textContent:'' });
  return fields.get(id);
}
const window = {};
vm.runInNewContext(source,{window,document:{getElementById}});
const math = window.MathCalcs;
const result = id => getElementById('res-'+id).textContent;
function enter(prefix, inputs) {
  for (const [key,value] of Object.entries(inputs)) getElementById(prefix+'-'+key).value=String(value);
}
enter('ratio',{a:1,b:0,c:4});
math.calcRatio();
assert.equal(result('ratio-decimal'),'—');
enter('ratio',{a:0.00001,b:0.000025,c:8});
math.calcRatio();
assert.equal(result('ratio-simple'),'2 : 5');
assert.equal(result('ratio-d'),'20');
enter('ratio',{a:3,b:2,c:''});
math.calcRatio();
assert.equal(result('ratio-d'),'—');
assert.equal(result('ratio-simple'),'3 : 2');
for(const [x,n,expected] of [[-8,3,-2],[64,6,2],[0,5,0],[9,2,3]]){
  enter('root',{x,n});
  math.calcRoot();
  assert.equal(Number(result('root-val')),expected);
}
enter('root',{x:16,n:2.5});
math.calcRoot();
assert.match(result('root-val'),/whole degree/);
for(const [shape,expected] of Object.entries({
  sphere:32*Math.PI/3, cylinder:12*Math.PI, cone:4*Math.PI,
  cube:8, cuboid:24, pyramid:4, ellipsoid:32*Math.PI, capsule:68*Math.PI/3
})){
  enter('vol',{shape,p1:2,p2:3,p3:4});
  math.calcVolume();
  const value = Number(result('vol-value').replace(',','.'));
  assert.ok(Math.abs(value-expected)<0.000051,shape);
}
// Every shape must retain its own cubic-unit result and convert capacity correctly.
for (const [unit, metres] of Object.entries({m:1, cm:0.01, mm:0.001, ft:0.3048, in:0.0254})) {
  for (const [shape, expected] of Object.entries({
    sphere:32*Math.PI/3, cylinder:12*Math.PI, cone:4*Math.PI,
    cube:8, cuboid:24, pyramid:4, ellipsoid:32*Math.PI, capsule:68*Math.PI/3
  })) {
    enter('vol',{shape,unit,p1:2,p2:3,p3:4});
    math.calcVolume();
    const value = id => parseFloat(result(id).replaceAll(',',''));
    const approx = (actual, target) => assert.ok(Math.abs(actual-target) <= Math.max(0.000051, target*0.000051), `${shape} ${unit}: ${actual} != ${target}`);
    approx(value('vol-value'), expected);
    approx(value('vol-liters'), expected*metres**3*1000);
    approx(value('vol-gallons'), expected*metres**3/0.003785411784);
    approx(value('vol-cm3'), expected*metres**3*1e6);
    approx(value('vol-ft3'), expected*metres**3/0.3048**3);
    assert.equal(getElementById('vol-result-unit').textContent, unit+'³');
  }
}
enter('vol',{shape:'cylinder',unit:'cm',p1:3,p2:5});
math.calcVolume();
assert.match(getElementById('vol-diagram').innerHTML,/r = 3 cm/);
assert.match(getElementById('vol-diagram').innerHTML,/h = 5 cm/);
assert.match(getElementById('vol-formula-banner').innerHTML,/π × 3² × 5/);
enter('vol',{shape:'cylinder',p2:0});
math.calcVolume();
assert.equal(result('vol-value'),'—');
assert.equal(result('vol-liters'),'—');
enter('vol',{shape:'cube',unit:'m',p1:'1e120'});
math.calcVolume();
assert.equal(result('vol-value'),'—');
console.log('Math edge tests passed: ratio, roots, all 8 volume shapes × 5 units, cylinder diagram, invalid dimensions, overflow.');
