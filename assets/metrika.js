/* Яндекс Метрика: код счётчика загружается после первого действия посетителя
   (прокрутка, движение мыши, касание, клавиша), чтобы не тормозить открытие страницы.
   Вызовы ym() до загрузки копятся в очереди и отправляются потом. */
(function(w,d){
  var ID=114900381, SRC="https://mc.yandex.ru/metrika/tag.js", done=false;
  w.ym=w.ym||function(){(w.ym.a=w.ym.a||[]).push(arguments)}; w.ym.l=1*new Date();
  w.ym(ID,"init",{clickmap:true,trackLinks:true,accurateTrackBounce:true,webvisor:true});
  var EV=["scroll","wheel","mousemove","pointerdown","touchstart","keydown"];
  function load(){
    if(done)return; done=true;
    EV.forEach(function(e){w.removeEventListener(e,load,{passive:true})});
    var go=function(){var s=d.createElement("script");s.async=true;s.src=SRC;d.head.appendChild(s)};
    (w.requestIdleCallback||function(f){setTimeout(f,1)})(go,{timeout:2000});
  }
  EV.forEach(function(e){w.addEventListener(e,load,{passive:true})});
  d.addEventListener("click",function(e){
    var a=e.target.closest&&e.target.closest("a[href]"); if(!a)return; var h=a.href, g="";
    if(h.indexOf("fizika-kubrakova.ru")>-1)g="to_tutor";
    else if(/vk\.(ru|com)\//.test(h))g="to_vk";
    else if(/t\.me\//.test(h))g="to_telegram";
    else if(/youtube\.com/.test(h))g="to_youtube";
    if(g)w.ym(ID,"reachGoal",g);
  });
})(window,document);
