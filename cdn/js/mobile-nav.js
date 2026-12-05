(function(){
  var burger=document.getElementById('mBurger'), nav=document.getElementById('mNav'), close=document.getElementById('mnClose');
  if(burger&&nav){
    var hc=document.querySelector('.header .hcont');
    if(hc && burger.parentNode!==hc){ hc.appendChild(burger); }
    var open=function(v){
      if(v){ nav.classList.add('open'); burger.classList.add('on'); }
      else { nav.classList.remove('open'); burger.classList.remove('on'); }
    };
    burger.addEventListener('click',function(e){ e.preventDefault(); open(!nav.classList.contains('open')); });
    if(close){ close.addEventListener('click',function(e){ e.preventDefault(); open(false); }); }
    nav.addEventListener('click',function(e){ if(e.target===nav) open(false); });
    document.addEventListener('keydown',function(e){ if(e.key==='Escape') open(false); });
  }
  /* 友情链接在手机端挪到页脚之前，跨断点只执行一次，避免拖动时抖动 */
  var lk=document.querySelector('.linkMain'), mf=document.querySelector('.m-foot');
  if(lk&&mf){
    var home={p:lk.parentNode,n:lk.nextSibling}, cur=null;
    var place=function(){
      var m=window.innerWidth<=768;
      if(m===cur) return;
      cur=m;
      if(m){ if(lk.nextSibling!==mf){ mf.parentNode.insertBefore(lk,mf); } }
      else if(lk.parentNode!==home.p){ home.p.insertBefore(lk,home.n); }
    };
    place();
    window.addEventListener('resize',place);
    window.addEventListener('orientationchange',place);
  }
})();