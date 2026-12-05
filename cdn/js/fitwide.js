(function(){
  var BP=768, DESK=1200, raf=0;
  function fit(){
    var d=document.documentElement, w=d.clientWidth;
    if(w>BP && w<DESK){
      var z=(w/DESK).toFixed(4);
      if(d.style.zoom!==z){ d.style.zoom=z; }
    } else if(d.style.zoom){ d.style.zoom=''; }
  }
  function on(){ if(raf) return; raf=requestAnimationFrame(function(){ raf=0; fit(); }); }
  fit();
  window.addEventListener('resize', on);
  window.addEventListener('orientationchange', on);
})();
