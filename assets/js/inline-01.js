(function(){
      var button=document.getElementById("nav-toggle");
      var bar=button&&button.closest(".bar");
      var navigation=document.getElementById("primary-navigation");
      if(!button||!bar||!navigation)return;
      function closeMenu(){bar.classList.remove("nav-open");button.setAttribute("aria-expanded","false");button.setAttribute("aria-label","Ouvrir le menu");}
      button.addEventListener("click",function(){
        var isOpen=button.getAttribute("aria-expanded")==="true";
        if(isOpen){closeMenu();return;}
        bar.classList.add("nav-open");button.setAttribute("aria-expanded","true");button.setAttribute("aria-label","Fermer le menu");
      });
      navigation.addEventListener("click",function(event){if(event.target.closest("a"))closeMenu();});
      document.addEventListener("keydown",function(event){if(event.key==="Escape")closeMenu();});
      window.addEventListener("resize",function(){if(window.innerWidth>760)closeMenu();});
      document.addEventListener("click",function(event){if(!event.target.closest("header .bar"))closeMenu();});
      var report=document.getElementById("nav-report");
      if(report)report.addEventListener("click",function(){
        var type=document.getElementById("declaration-type");
        if(type){type.value="confused";type.dispatchEvent(new Event("change"));}
      });
    })();
