'use client';
import {useState} from 'react';
import {tools} from '../lib/health-tools';
import css from './HealthTool.module.css';
export default function HealthTool({kind}){
 const [result,setResult]=useState('');
 const [,title,intro]=tools[kind];
 const energy=kind==='bmr'||kind==='calorie';
 function calculate(e){
   e.preventDefault();
   const f=new FormData(e.currentTarget);
   const h=Number(f.get('height')), w=Number(f.get('weight')), square=(h/100)**2;
   if(kind==='bmi')return setResult((w/square).toFixed(1)+' kg/m²');
   if(kind==='ideal')return setResult('BMI reference boundaries: '+(18.5*square).toFixed(1)+' to '+(25*square).toFixed(1)+' kg');
   const rest=10*w+6.25*h-5*Number(f.get('age'))+Number(f.get('sex'));
   setResult(rest<=0?'Check your measurements.':Math.round(rest*Number(f.get('activity')||1))+' kcal/day');
 }
 return <main className={css.page}>
  <nav><a href="/">Numzyra</a> / <a href="/fitness">Fitness</a></nav>
  <h1>{title}</h1><p>{intro}</p>
  <form className={kind==='bmi'?css.card:'calc-panel '+css.card} onSubmit={calculate} onChange={()=>setResult('')}>
   <label>Height (cm)<input required name="height" type="number" min="80" max="270" step="any"/></label>
   {kind!=='ideal'&&<label>Weight (kg)<input required name="weight" type="number" min="20" max="650" step="any"/></label>}
   {energy&&<><label>Age (20–78 years)<input required name="age" type="number" min="20" max="78"/></label>
   <label>Sex used in the equation<select name="sex" required defaultValue=""><option value="">Select</option><option value="5">Male</option><option value="-161">Female</option></select></label></>}
   {kind==='calorie'&&<label>Activity estimate<select name="activity"><option value="1.2">Sedentary × 1.2</option><option value="1.375">Light × 1.375</option><option value="1.55">Moderate × 1.55</option><option value="1.725">Very active × 1.725</option></select></label>}
   <button type="submit">Calculate</button><output aria-live="polite">{result}</output>
  </form>
  <aside className="nz-explain">
   <p>{energy?'Use centimetres and kilograms. The estimate is in kilocalories per day.':'Use height in centimetres, not metres.'}</p>
   <details><summary>Example: {title.replace(' Calculator','')}</summary><p>{{
     bmi:'175 cm = 1.75 m. For 70 kg, BMI = 70 ÷ (1.75 × 1.75) ≈ 22.9 kg/m².',
     ideal:'For 175 cm, multiply 1.75² by 18.5 and 25. The reference boundaries are about 56.7 and 76.6 kg. These are not personal targets.',
     bmr:'For a 30-year-old male, 175 cm and 70 kg, 700 + 1,093.75 − 150 + 5 = 1,648.75 kcal/day at rest.',
     calorie:'For a 30-year-old male, 175 cm and 70 kg, the resting estimate is 1,648.75 kcal/day. With a 1.2 multiplier, maintenance is about 1,979 kcal/day.'
   }[kind]}</p></details>
  </aside>
  {energy&&<p>Resting kcal/day ≈ 10 × kg + 6.25 × cm − 5 × age in years, plus 5 for males or minus 161 for females.</p>}
  <p>For adults aged 20 and over. Not for pregnancy or individual treatment decisions. Estimates only, not medical advice. <a href={energy?'https://pubmed.ncbi.nlm.nih.gov/2305711/':'https://www.cdc.gov/bmi/adult-calculator/bmi-categories.html'}>{energy?'Resting energy study':'CDC BMI categories'}</a></p>
  <nav>{Object.values(tools).filter(x=>x[1]!==title).map(([url,name])=><a key={url} href={url}>{name}</a>)}</nav>
 </main>
}
