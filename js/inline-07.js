(function(){
  var d=document.querySelector(".navette-fold");
  if(!d)return;
  function ouvrir(){if(location.hash==="#navettes")d.open=true}
  window.addEventListener("hashchange",ouvrir);
  document.addEventListener("click",function(e){
    var a=e.target.closest&&e.target.closest('a[href="#navettes"]');
    if(a)d.open=true;
  });
  ouvrir();
})();
