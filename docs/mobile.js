/* Isolated mobile enhancements; existing handlers remain unchanged. */
(() => {
 const mq=matchMedia('(max-width:760px)');
 const nav=document.querySelector('.bar nav');
 const menu=document.querySelector('.mobile-menu');
 const close=()=>{if(nav&&menu){nav.classList.remove('mobile-open');menu.setAttribute('aria-expanded','false')}};
 if(menu&&nav){
   menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';nav.classList.toggle('mobile-open',open);menu.setAttribute('aria-expanded',String(open))});
   nav.addEventListener('click',e=>{if(e.target.closest('a'))close()});
   document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){close();menu.focus()}});
   document.addEventListener('click',e=>{if(!nav.contains(e.target)&&!menu.contains(e.target))close()});
   mq.addEventListener('change',close);
 }
 const install=(parent,heading,content,i,initial)=>{
   if(!parent||!heading||!content)return;
   const b=document.createElement('button');b.type='button';b.className='mobile-fold';
   b.textContent=heading.textContent;b.setAttribute('aria-expanded',String(initial));
   content.id=content.id||'mobile-details-'+i;content.classList.add('mobile-fold-content');
   b.setAttribute('aria-controls',content.id);
   b.addEventListener('click',()=>b.setAttribute('aria-expanded',String(b.getAttribute('aria-expanded')!=='true')));
   parent.insertBefore(b,content);parent.classList.add('mobile-enhanced');
 };
 document.querySelectorAll('.villages li').forEach((p,i)=>install(p,p.querySelector('b'),p.querySelector('span'),'village-'+i,false));
 document.querySelectorAll('.guides article').forEach((p,i)=>install(p,p.querySelector('h3'),p.querySelector('p'),'guide-'+i,i===0));
 const pc=document.querySelector('[data-platform=pc]'),apk=document.querySelector('[data-platform=apk]');
 const guides=document.querySelectorAll('.guides .mobile-fold');
 function selectGuide(index){if(!mq.matches)return;guides.forEach((b,i)=>b.setAttribute('aria-expanded',String(i===index)))}
 pc?.addEventListener('click',()=>selectGuide(3));apk?.addEventListener('click',()=>selectGuide(0));
})();
/* Mobile map: overview plus unambiguous access to every map location. */
(() => {
 const frame=document.querySelector('.worldmap .map-frame'), pins=document.querySelector('#map-pins');
 if(!frame||!pins)return;
 const scroller=document.createElement('div');scroller.className='mobile-map-scroll';
 frame.before(scroller);scroller.append(frame);
 const controls=document.createElement('div');controls.className='mobile-map-controls';
 const zoom=document.createElement('button');zoom.type='button';zoom.textContent='Karte vergrößern';zoom.setAttribute('aria-expanded','false');
 const label=document.createElement('label');label.htmlFor='mobile-map-place';label.textContent='Schauplatz auswählen';
 const select=document.createElement('select');select.id='mobile-map-place';select.disabled=true;
 select.add(new Option('Ort auswählen …',''));
 const result=document.createElement('div');result.className='mobile-map-result';result.hidden=true;result.setAttribute('aria-live','polite');
 controls.append(zoom,label,select,result);scroller.after(controls);
 zoom.addEventListener('click',()=>{const open=scroller.classList.toggle('map-zoomed');zoom.setAttribute('aria-expanded',String(open));zoom.textContent=open?'Kartenübersicht':'Karte vergrößern';if(!open)scroller.scrollLeft=0});
 fetch('./karte.json').then(r=>r.json()).then(points=>{
  const entries=points.map((p,i)=>({p,i})).sort((a,b)=>a.p.orte[0].localeCompare(b.p.orte[0],'de'));
  entries.forEach(({p,i})=>select.add(new Option(p.orte[0]+' · '+p.land,String(i))));select.disabled=false;
  function show(i){const point=points[i];if(!point)return;result.replaceChildren();
   const heading=document.createElement('strong');heading.textContent=point.land;result.append(heading);
   const list=document.createElement('ul');point.orte.forEach(name=>{const li=document.createElement('li');li.textContent=name;list.append(li)});result.append(list);result.hidden=false;
  }
  select.addEventListener('change',()=>{if(select.value===''){result.hidden=true;return}const i=Number(select.value);const b=pins.querySelectorAll('.map-pin')[i];if(b&&b.getAttribute('aria-expanded')!=='true')b.click();show(i);if(b&&scroller.classList.contains('map-zoomed'))scroller.scrollLeft=Math.max(0,b.offsetLeft-scroller.clientWidth/2)});
  pins.addEventListener('click',e=>{const b=e.target.closest('.map-pin');if(!b)return;const i=Array.from(pins.querySelectorAll('.map-pin')).indexOf(b);if(i>=0&&b.getAttribute('aria-expanded')==='true'){select.value=String(i);show(i)}});
  // Existing pin handlers stop bubbling; capture the event and read their final state.
  pins.addEventListener('click',e=>{const b=e.target.closest('.map-pin');if(!b)return;queueMicrotask(()=>{const i=Array.from(pins.querySelectorAll('.map-pin')).indexOf(b);if(i>=0&&b.getAttribute('aria-expanded')==='true'){select.value=String(i);show(i)}})},true);
 }).catch(()=>{select.firstElementChild.textContent='Ortsliste nicht verfügbar'});
})();
