(function(){
  var box=document.getElementById("fiche-bag-photos"),ticket=document.getElementById("ph2"),ids=["baggage-photo","taken-baggage-photo"];
  function show(){
    box.replaceChildren();
    ids.forEach(function(id){
      var input=document.getElementById(id),file=input.files&&input.files[0];
      if(!file)return;
      var img=new Image();img.alt=input.labels[0].textContent;
      img.style.cssText="display:block;max-width:100%;max-height:240px;margin:0 auto 12px;border-radius:10px";
      box.appendChild(img);
      var r=new FileReader();r.onload=function(){img.src=r.result};r.readAsDataURL(file);
    });
    var none=box.children.length&&!document.getElementById("ticket").files.length;
    ticket.style.display=none?"none":"";
  }
  ids.concat("ticket").forEach(function(id){document.getElementById(id).addEventListener("change",show)});
})();
