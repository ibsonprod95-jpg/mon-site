(function(){
  var w=document.querySelector(".assistant-widget"),last=window.scrollY;
  if(!w)return;
  addEventListener("scroll",function(){
    if(innerWidth>600)return;
    var y=window.scrollY,open=w.querySelector('[aria-expanded="true"]');
    var haut=y<120,bas=innerHeight+y>=document.documentElement.scrollHeight-200;
    if(!open&&y>last+6&&!haut&&!bas)w.classList.add("away");
    else if(y<last-6||haut||bas||open)w.classList.remove("away");
    last=y;
  },{passive:true});
})();
