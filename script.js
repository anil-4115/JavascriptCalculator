'use strict';
let entry='0', stored=null, operator=null, fresh=false, failed=false, history=[], completed='';
const display=document.getElementById('display'), expression=document.getElementById('expression');
const symbols={'+':'+','−':'−','×':'×','÷':'÷'};
function format(n){if(!Number.isFinite(n))throw Error('Result out of range');return String(Number(n.toPrecision(12)));}
function calculate(a,b,op){if(op==='÷'&&b===0)throw Error('Cannot divide by zero');return format(op==='+'?a+b:op==='−'?a-b:op==='×'?a*b:a/b);}
function render(){display.textContent=entry;expression.textContent=failed?'Invalid calculation':operator!==null?stored+' '+operator+(fresh?'':' '+entry):(completed||'Ready to calculate');}
function reset(){entry='0';stored=null;operator=null;fresh=false;failed=false;completed='';}
function addHistory(label,result){history.unshift({label,result});history=history.slice(0,20);renderHistory();}
function renderHistory(){const list=document.getElementById('history');list.replaceChildren();for(const item of history){const li=document.createElement('li'),small=document.createElement('small'),strong=document.createElement('strong');small.textContent=item.label;strong.textContent=item.result;li.append(small,strong);list.append(li);}document.getElementById('empty').hidden=history.length>0;}
function press(key){try{
if(key==='AC'){reset();}
else if(key==='C'){if(failed)reset();else{entry='0';fresh=false;completed='';}}
else if(/^[0-9.]$/.test(key)){if(failed)reset();if(fresh){entry='0';fresh=false;}completed='';if(key==='.'&&!entry.includes('.'))entry+='.';else if(key!=='.'&&entry.length<15)entry=entry==='0'?key:entry+key;}
else if(!failed&&key==='±'){completed='';entry=format(-Number(entry));fresh=false;}
else if(!failed&&key==='%'){completed=entry+'% =';entry=format(Number(entry)/100);fresh=false;}
else if(!failed&&Object.hasOwn(symbols,key)){if(operator!==null&&!fresh)entry=calculate(stored,Number(entry),operator);completed='';stored=Number(entry);operator=key;fresh=true;}
else if(!failed&&key==='='&&operator!==null&&!fresh){const label=stored+' '+operator+' '+entry;entry=calculate(stored,Number(entry),operator);completed=label+' =';addHistory(label,entry);stored=null;operator=null;fresh=true;}
}catch(error){entry=error.message;failed=true;stored=null;operator=null;fresh=true;}render();}
document.querySelectorAll('[data-key]').forEach(button=>button.addEventListener('click',()=>press(button.dataset.key)));
document.getElementById('calculator').addEventListener('submit',e=>e.preventDefault());
document.addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey)return;const map={'*':'×','/':'÷','-':'−','Enter':'=','Escape':'AC','Delete':'C','Backspace':'C'};if(e.key==='Enter'&&document.activeElement.tagName==='BUTTON')return;const key=map[e.key]||e.key;if(/^[0-9.+%]$/.test(key)||Object.hasOwn(symbols,key)||['=','AC','C'].includes(key)){e.preventDefault();press(key);}});
document.getElementById('clearHistory').addEventListener('click',()=>{history=[];renderHistory();});
const theme=document.getElementById('theme');let saved;try{saved=localStorage.getItem('forma-theme');}catch{}document.documentElement.dataset.theme=saved==='dark'?'dark':'light';theme.addEventListener('click',()=>{const next=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=next;try{localStorage.setItem('forma-theme',next);}catch{}});render();renderHistory();