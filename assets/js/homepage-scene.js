
const demos={isp:['From bill to receipt',['Monthly bill','Sample customer account','Due'],['Payment collected','Field staff records it','Recorded'],['Receipt ready','Share on WhatsApp','Ready']],tijarat:['From stock to delivery',['Stock listed','Sample shop product','Available'],['Order received','From Digital Bazar','New'],['Delivery assigned','Sent to Digital Rider','Assigned']]};const buttons=[...document.querySelectorAll('.tabs button')]; const rows=[...document.querySelectorAll('.workflow-step')];buttons.forEach(btn=>btn.addEventListener('click',()=>{const d=demos[btn.dataset.key];document.getElementById('screen-title').textContent=d[0];rows.forEach((row,i)=>{const [name,note,status]=d[i+1];row.querySelector('strong').textContent=name;row.querySelector('small').textContent=note;row.querySelector('.state').textContent=status});buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));}));
;

(() => {
 const stage=document.querySelector('.hero-stage'), toggle=stage.querySelector('.motion-toggle'), headline=document.getElementById('hero-title');
 const media=window.matchMedia('(prefers-reduced-motion: reduce)');
 let allowed=!media.matches;
 let index=0;
 const parts=[...headline.childNodes].flatMap(node=>node.nodeType===3?node.textContent.split(/(\s+)/).filter(Boolean).map(t=>document.createTextNode(t)):[node]);
 headline.replaceChildren(...parts.map(part=>{
   if(part.nodeType===3 && /^\s+$/.test(part.textContent)) return part;
   const wrapper=document.createElement('span');wrapper.className='w';wrapper.style.setProperty('--i',index++);wrapper.append(part);return wrapper;
 }));
 headline.classList.add('split-in');
 function sync(){
   stage.classList.toggle('motion-off',!allowed);
   toggle.textContent=allowed?'Pause animation':'Play animation';
 }
 toggle.hidden=false;
 toggle.addEventListener('click',()=>{allowed=!allowed;sync();});
 media.addEventListener('change',(e)=>{allowed=!e.matches;sync();});
 sync();
})();

