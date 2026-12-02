
const by=id=>document.getElementById(id), set=s=>by('status').textContent=s;
const mode=by('demo')?.dataset.kind;
if(mode==='width'){
let flipped=false;function choose(phone){by('box').classList.toggle('phone',phone);by('phone').setAttribute('aria-pressed',String(phone));by('wide').setAttribute('aria-pressed',String(!phone));}
by('wide').onclick=()=>choose(false);by('phone').onclick=()=>choose(true);by('act').onclick=()=>{flipped=!flipped;set(flipped?'Sample lunch menu: seasonal vegetable bowl, soup of the day and coffee.':'');by('act').textContent=flipped?'Close lunch menu':'View lunch menu'}
}else if(mode==='booking'){
let time='',done=false;document.querySelectorAll('.slot').forEach(btn=>btn.onclick=()=>{if(done)return;time=btn.dataset.time;document.querySelectorAll('.slot').forEach(s=>{s.classList.toggle('active',s===btn);s.setAttribute('aria-pressed',String(s===btn))});by('act').disabled=false;set('Selected '+time+'.');});
by('act').onclick=()=>{if(done){location.reload();return}const b=by('act');b.disabled=true;done=true;document.querySelectorAll('.slot').forEach(x=>x.disabled=true);b.textContent='Saving';set('Saving your selection…');setTimeout(()=>{b.disabled=false;b.textContent='Reset';set('Demo booking confirmed for '+time+'.')},550)}
}else if(mode==='lunch'){by('act').onclick=()=>{const n=by('note').value.trim();set('Demo request for '+by('time').value+(n?' · Dietary note: '+n:' · No dietary note supplied.')+' · Nothing sent.')}
}else if(mode==='signal'){const render=()=>{const v=Number(by('level').value);by('read').textContent=v+'%';by('fill').style.width=v+'%';set(v<25?'Weak input':v>=80?'High input':'Signal ready')};by('level').oninput=render;render()
}else if(mode==='undo'){let current='Continue',prior=null;by('act').onclick=()=>{let next=by('name').value.trim();if(!next||next===current){set('Enter a different label first.');return}prior=current;current=next;by('current').textContent=current;by('undo').disabled=false;set('Change saved locally.')};by('undo').onclick=()=>{if(prior===null)return;current=prior;prior=null;by('name').value=current;by('current').textContent=current;by('undo').disabled=true;set('Previous label restored.')};}
