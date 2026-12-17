/* Vanta.js（FOG）の動く背景：サンセットオレンジ × ジャパンブルー。動きを減らす設定の端末では止めて、静かなグラデーションのみ。 */
(function(){
  var fx=null,el=document.getElementById('vbg');
  var COL={
    dark:{highlightColor:0xD9B47A,midtoneColor:0x1740C8,lowlightColor:0x070A16,baseColor:0x020308,blurFactor:0.32,speed:0.9,zoom:0.9},
    light:{highlightColor:0xE8C48A,midtoneColor:0x7FA3EC,lowlightColor:0xD5E2F8,baseColor:0xF4F7FD,blurFactor:0.36,speed:0.8,zoom:0.9}
  };
  function reduced(){return window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches}
  function start(th){
    if(!el||!window.VANTA||!window.THREE||reduced())return;
    if(fx){try{fx.destroy()}catch(e){}fx=null}
    var o={el:el,mouseControls:false,touchControls:false,gyroControls:false,minHeight:200,minWidth:200,scale:1,scaleMobile:1};
    var c=COL[th==='light'?'light':'dark'];for(var k in c)o[k]=c[k];
    try{fx=window.VANTA.FOG(o);document.documentElement.classList.add('vanta-on')}catch(e){fx=null}
  }
  window.zjBg=start;
  start(document.documentElement.getAttribute('data-theme'));
  document.addEventListener('visibilitychange',function(){if(!fx)return;try{if(document.hidden&&fx.renderer)fx.renderer.setAnimationLoop&&0}catch(e){}});
})();
