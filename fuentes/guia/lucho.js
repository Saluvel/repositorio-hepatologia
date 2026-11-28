/* Versión de estudio de Lucho: menú móvil y glosario (definiciones al tocar). GLOSARIO viene de glosario.json */
(function(){var nav=document.getElementById('nav'),b=document.getElementById('navtoggle'),s=document.getElementById('navsearch');
function set(o){nav.classList.toggle('abierto',o);b.setAttribute('aria-expanded',o?'true':'false');}
b.addEventListener('click',function(){set(!nav.classList.contains('abierto'))});
document.getElementById('navlinks').addEventListener('click',function(e){if(e.target.closest('a')&&matchMedia('(max-width:900px)').matches)set(false)});
if(s)s.addEventListener('input',function(){if(s.value)set(true)});})();
(function(){var G=window.GLOSARIO||[];var dl=document.getElementById('glos-lista');
if(dl){G.slice().sort(function(a,b){return a[0].localeCompare(b[0],'es')}).forEach(function(g){var dt=document.createElement('dt');dt.textContent=g[0];var dd=document.createElement('dd');dd.textContent=g[1];dl.appendChild(dt);dl.appendChild(dd);});}
var main=document.querySelector('main');if(!main)return;
var terms=G.map(function(g){var t=g[0];var ci=t===t.toLowerCase();var esc=t.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
 return {t:t,d:g[1],re:new RegExp('(^|[^\\p{L}\\d])('+esc+')(?![\\p{L}\\d])',ci?'iu':'u')};}).sort(function(a,b){return b.t.length-a.t.length});
var SKIP={H1:1,H2:1,H3:1,A:1,BUTTON:1,ABBR:1,SCRIPT:1,STYLE:1,LABEL:1,INPUT:1,DT:1,DD:1};
var used={};
var w=document.createTreeWalker(main,NodeFilter.SHOW_TEXT|NodeFilter.SHOW_ELEMENT,{acceptNode:function(n){
 if(n.nodeType===1){if(SKIP[n.tagName]||n.classList.contains('qz')||n.id==='glos-lista'||n.classList.contains('pe-t'))return NodeFilter.FILTER_REJECT;return NodeFilter.FILTER_SKIP;}
 return NodeFilter.FILTER_ACCEPT;}});
var nodes=[],n,sec='';
// track section by h2 order
var all=[];while(n=w.nextNode())all.push(n);
var h2s=[].slice.call(main.querySelectorAll('h2'));
for(var ai=0;ai<all.length;ai++)(function(tn){
 var s='';for(var i=h2s.length-1;i>=0;i--){if(h2s[i].compareDocumentPosition(tn)&Node.DOCUMENT_POSITION_FOLLOWING){s=h2s[i].id;break;}}
 if(s==='glosario'||s==='fuentes')return;
 var node=tn;
 for(var k=0;k<terms.length;k++){var T=terms[k];var key=s+'|'+T.t;if(used[key])continue;
  var m=T.re.exec(node.nodeValue);if(!m)continue;used[key]=1;
  var st=m.index+m[1].length;var mid=node.splitText(st);var rest=mid.splitText(m[2].length);
  var ab=document.createElement('abbr');ab.className='gl';ab.tabIndex=0;ab.setAttribute('data-d',T.d);ab.title='';ab.textContent=mid.nodeValue;
  mid.parentNode.replaceChild(ab,mid);
  // continue scanning the remaining text with other terms: keep node as the left part, also process rest
  all.push(rest);
 }
})(all[ai]);
var pop=document.createElement('div');pop.id='gl-pop';document.body.appendChild(pop);var cur=null;
function show(el){cur=el;pop.innerHTML='<b>'+el.textContent+':</b> '+el.getAttribute('data-d');pop.style.display='block';
 var r=el.getBoundingClientRect();var pw=Math.min(300,document.documentElement.clientWidth-24);pop.style.maxWidth=pw+'px';
 var x=r.left+window.scrollX;var maxX=window.scrollX+document.documentElement.clientWidth-pop.offsetWidth-12;if(x>maxX)x=maxX;if(x<window.scrollX+12)x=window.scrollX+12;
 pop.style.left=x+'px';pop.style.top=(r.bottom+window.scrollY+6)+'px';}
function hide(){pop.style.display='none';cur=null;}
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('abbr.gl');if(a){e.preventDefault();if(cur===a)hide();else show(a);}else if(!pop.contains(e.target))hide();});
document.addEventListener('keydown',function(e){if(e.key==='Escape')hide();if(e.key==='Enter'&&document.activeElement&&document.activeElement.matches&&document.activeElement.matches('abbr.gl'))show(document.activeElement);});
window.addEventListener('resize',hide);
})();
