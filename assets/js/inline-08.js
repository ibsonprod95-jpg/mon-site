(function(){
  document.querySelectorAll(".settings-segmented").forEach(function(group){
    var select=document.getElementById(group.getAttribute("data-setting-select"));
    if(!select)throw new Error("Sélecteur de préférence introuvable.");
    var buttons=group.querySelectorAll("button[data-setting-value]");
    function synchronize(){
      buttons.forEach(function(button){
        button.setAttribute("aria-pressed",String(button.getAttribute("data-setting-value")===select.value));
      });
    }
    group.addEventListener("click",function(event){
      var button=event.target.closest("button[data-setting-value]");
      if(!button||!group.contains(button))return;
      select.value=button.getAttribute("data-setting-value");
      select.dispatchEvent(new Event("change",{bubbles:true}));
      synchronize();
    });
    select.addEventListener("change",synchronize);
    synchronize();
  });
})();
