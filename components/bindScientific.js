import {evaluateSciExpression,formatCalcNumber} from '../lib/scientific-engine';
export function bindScientific(){
  let angle='DEG', answer='0', done=false;
  const display=()=>document.getElementById('nz-expression');
  const hint=()=>document.getElementById('nz-history');
  function press(key){
    const input=display();
    if(!input)return;
    let x=input.value;
    if(key==='DEG'){
      angle=angle==='DEG'?'RAD':'DEG';
      document.querySelector('[data-sci="DEG"]').textContent=angle;
      hint().textContent=angle;
      return;
    }
    if(key==='='){
      if(!x.trim())return;
      const missing=(x.match(/\(/g)||[]).length-(x.match(/\)/g)||[]).length;
      if(missing>0)x+=')'.repeat(missing);
      try{
        const result=formatCalcNumber(evaluateSciExpression(x,angle));
        if(result==='Error')throw Error();
        hint().textContent=angle+' · '+x+' =';
        input.value=answer=result;done=true;
      }catch{hint().textContent='Check the expression · '+angle;}
      return;
    }
    if(done&&!['+','−','×','÷','xʸ','x²','1/x','x!','%'].includes(key))x='';
    hint().textContent=angle;done=false;
    if(key==='AC')x='';
    else if(key==='⌫')x=x.slice(0,-1);
    else if(key==='1/x')x=x?'1/('+x+')':'1/(';
    else {
      const sym={sin:'sin(',cos:'cos(',tan:'tan(',log:'log(',ln:'ln(','√':'√(','x²':'^2','xʸ':'^','x!':'!',Ans:'('+answer+')'}[key]??key;
      if(/[0-9)π!%]$/.test(x)&&/^(sin|cos|tan|log|ln|π|e|√|\()/.test(sym))x+='×';
      x+=sym;
    }
    input.value=x.slice(0,180);input.scrollLeft=input.scrollWidth;
  }
  function click(e){
    const key=e.target.closest?.('#nz-scientific [data-sci]');
    if(key)press(key.dataset.sci);
  }
  function change(e){
    if(e.target===display()){done=false;hint().textContent=angle;}
  }
  function keyboard(e){
    if(e.target!==display())return;
    if(e.key==='Enter'||e.key==='='){e.preventDefault();press('=');}
    if(e.key==='Escape'){e.preventDefault();press('AC');}
  }
  document.addEventListener('click',click);
  document.addEventListener('input',change);
  document.addEventListener('keydown',keyboard);
  return ()=>{document.removeEventListener('click',click);document.removeEventListener('input',change);document.removeEventListener('keydown',keyboard);};
}
