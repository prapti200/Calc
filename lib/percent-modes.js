// label, question, input A, input B, first example, second example, equation
export const modes = [
 ['Percent of a number','What is a percentage of a number?','Percentage (%)','Number',20,280,'Percentage ÷ 100 × number'],
 ['What percent?','What percent is one number of another?','Part','Whole',30,120,'Part ÷ whole × 100'],
 ['Percent change','How much did the value increase or decrease?','Original value','New value',20000,18000,'(New − original) ÷ |original| × 100'],
 ['Find the whole','If you know a part and its percentage, what is the total?','Known part','Percentage (%)',30,15,'Part × 100 ÷ percentage'],
 ['Percent difference','How different are two non-negative values?','First value','Second value',80,100,'Absolute gap ÷ average × 100'],
 ['Increase by %','What is the new value after a raise?','Starting amount','Increase (%)',800,15,'Amount × (1 + rate ÷ 100)'],
 ['Decrease by %','What remains after a percentage reduction?','Starting amount','Decrease (%)',800,15,'Amount × (1 − rate ÷ 100)'],
 ['Before increase','What was the original value before an increase?','Final amount','Increase (%)',115,15,'Final ÷ (1 + rate ÷ 100)'],
 ['Before decrease','What was the original value before a decrease?','Final amount','Decrease (%)',85,15,'Final ÷ (1 − rate ÷ 100)'],
 ['Percentage points','How far apart are two rates?','Old rate (%)','New rate (%)',5,7,'New rate − old rate'],
 ['Marks percentage','What percentage did you score?','Marks earned','Maximum marks',432,500,'Marks earned ÷ maximum marks × 100'],
 ['Discount','What is the sale price after a discount?','List price','Discount (%)',120,25,'List price − (list price × discount ÷ 100)'],
 ['Add tax or tip','What is the total with tax or a tip?','Bill before charge','Tax or tip (%)',640,18,'Bill + (bill × rate ÷ 100)'],
 ['Successive changes','What is the combined percentage change?','First change (%)','Second change (%)',20,-20,'First + second + (first × second ÷ 100)'],
 ['Fraction to %','What is this fraction as a percentage?','Numerator','Denominator',3,8,'Numerator ÷ denominator × 100'],
 ['Percent error','How far is a measurement from the reference?','Measured value','Reference value',98,100,'Absolute error ÷ |reference| × 100']
];
export function renderPercent(){
 const nav=modes.map(([title],i)=>'<option value="'+(i+1)+'">'+title+'</option>').join('');
 const cards=modes.map(([title,q,l,r,a,b,formula],idx)=>{
   const n=idx+1;
   const input=(label,id,val)=>'<label for="'+id+'">'+label+'<input class="form-input" id="'+id+'" type="number" step="any" value="'+val+'" required></label>';
   return '<section class="pct-case" data-case="'+n+'"'+(idx?' hidden':'')+'><h2>'+q+'</h2><div class="pct-pair">'+input(l,n===1?'pct1-p':'pct'+n+'-x',a)+input(r,'pct'+n+'-y',b)+'</div><div class="pct-output" aria-live="polite"><small>Result</small><output id="res-pct-'+n+'" data-copyable="true">'+(idx?'—':'56')+'</output><span class="pct-note"></span></div><h3>How it works</h3><p>'+formula+'</p><div class="pct-steps"></div><div class="pct-buttons"><button type="button" data-pct-action="sample">Use example</button><button type="button" data-pct-action="clear">Clear</button><button type="button" data-pct-action="copy">Copy result</button></div></section>'
 }).join('');
 return '<div class="pct-studio"><span hidden class="panel-title">Percentage Calculator</span><div class="pct-select"><label for="pct-mode">Choose your calculation</label><select id="pct-mode">'+nav+'</select></div><div class="pct-shortcuts">'+modes.slice(0,5).map(([t],i)=>'<button type="button" data-pct-mode="'+(i+1)+'" aria-pressed="'+(i===0)+'">'+t+'</button>').join('')+'</div>'+cards+'</div>';
}
