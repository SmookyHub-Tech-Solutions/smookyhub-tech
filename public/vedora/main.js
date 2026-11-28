const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if('IntersectionObserver' in window&&!reducedMotion){
  document.documentElement.classList.add('js-ready');
  const observer=new IntersectionObserver(entries=>{for(const entry of entries)if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}},{threshold:.08});
  document.querySelectorAll('.reveal').forEach((element,index)=>{element.style.transitionDelay=`${Math.min(index%3,2)*65}ms`;observer.observe(element);});
}
const tabs=[...document.querySelectorAll('[data-tab]')];
function selectTab(tab){
  for(const item of tabs){item.setAttribute('aria-selected',String(item===tab));item.tabIndex=item===tab?0:-1;}
  document.querySelectorAll('[data-panel]').forEach(panel=>panel.hidden=panel.dataset.panel!==tab.dataset.tab);
}
for(const tab of tabs){tab.addEventListener('click',()=>selectTab(tab));tab.addEventListener('keydown',event=>{let next;if(event.key==='ArrowRight')next=tabs[(tabs.indexOf(tab)+1)%tabs.length];if(event.key==='ArrowLeft')next=tabs[(tabs.indexOf(tab)-1+tabs.length)%tabs.length];if(event.key==='Home')next=tabs[0];if(event.key==='End')next=tabs.at(-1);if(next){event.preventDefault();selectTab(next);next.focus();}});}
const cart=new Map();
function renderCart(){
  const lines=document.querySelector('#cart-lines');if(!lines)return;
  lines.replaceChildren();let total=0;
  if(cart.size===0){const empty=document.createElement('p');empty.className='empty-cart';empty.textContent='A good order starts here.';lines.append(empty);}
  for(const [name,item] of cart){total+=item.quantity*item.price;const row=document.createElement('div');row.className='cart-line';const label=document.createElement('span');label.textContent=`${item.quantity} × ${name}`;const amount=document.createElement('span');amount.textContent=`₦${(item.quantity*item.price).toLocaleString('en-NG')}`;row.append(label,amount);lines.append(row);}
  document.querySelector('#cart-total').textContent=`₦${total.toLocaleString('en-NG')}`;
  document.querySelector('#cart-status').textContent=`Preview total: ${total} naira. No sale is recorded.`;
}
document.querySelectorAll('[data-item]').forEach(button=>button.addEventListener('click',()=>{const name=button.dataset.item;const item=cart.get(name)||{quantity:0,price:Number(button.dataset.price)};item.quantity++;cart.set(name,item);renderCart();}));
document.querySelector('#reset-order')?.addEventListener('click',()=>{cart.clear();renderCart();});
const form=document.querySelector('.enquiry-form');
form?.addEventListener('submit',async event=>{
  event.preventDefault();const button=form.querySelector('button[type="submit"]');if(button.disabled)return;
  const status=form.querySelector('.form-status');const values=new FormData(form);
  button.disabled=true;button.textContent='Sending your enquiry…';status.textContent='';status.classList.remove('success');
  try{
    const response=await fetch('/api/enquiries',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({product:form.dataset.product,email:values.get('email'),website:values.get('website'),consent:values.get('consent')==='on'}),signal:AbortSignal.timeout(20000)});
    const result=await response.json();status.textContent=result.message||'We couldn’t finish your enquiry. Please try again.';status.classList.toggle('success',result.saved===true);
    if(result.emailSent)button.textContent='Enquiry received';else button.textContent=result.saved?'Retry confirmation email':'Send my enquiry';
  }catch{status.textContent='We couldn’t connect. Please check your connection and try again.';button.textContent='Send my enquiry';}
  finally{button.disabled=false;}
});
