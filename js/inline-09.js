(function(){
  var installButton=document.getElementById("install-app");
  var installManual=document.getElementById("install-manual");
  var installIos=document.getElementById("install-ios");
  var installStatus=document.getElementById("install-status");
  var deferredInstallPrompt=null;
  var isInstalled=false;

  function text(key){
    return typeof window.siteText==="function"?window.siteText(key):key;
  }
  function isStandalone(){
    return Boolean(
      (window.matchMedia&&window.matchMedia("(display-mode: standalone)").matches)||
      window.navigator.standalone===true
    );
  }
  function isIos(){
    return /iphone|ipad|ipod/i.test(window.navigator.userAgent)||
      (window.navigator.platform==="MacIntel"&&window.navigator.maxTouchPoints>1);
  }
  function showInstalled(){
    isInstalled=true;
    installButton.hidden=true;
    installManual.hidden=true;
    installIos.hidden=true;
    installStatus.hidden=false;
    installStatus.textContent=text("installStatus");
  }

  if(installButton&&installManual&&installIos&&installStatus){
    if(isStandalone()){
      showInstalled();
    }else{
      installIos.hidden=!isIos();
      installManual.hidden=isIos();
    }

    window.addEventListener("beforeinstallprompt",function(event){
      if(isStandalone())return;
      event.preventDefault();
      deferredInstallPrompt=event;
      installButton.hidden=false;
      installManual.hidden=true;
      installIos.hidden=true;
      installStatus.hidden=true;
    });

    installButton.addEventListener("click",async function(){
      if(!deferredInstallPrompt){
        installStatus.hidden=false;
        installStatus.textContent=text(isIos()?"installIos":"installManual");
        return;
      }
      var promptEvent=deferredInstallPrompt;
      deferredInstallPrompt=null;
      installButton.disabled=true;
      try{
        await promptEvent.prompt();
        var choice=await promptEvent.userChoice;
        if(choice.outcome==="accepted"){
          if(isInstalled){
            showInstalled();
          }else{
            installButton.hidden=true;
            installManual.hidden=true;
            installIos.hidden=true;
            installStatus.hidden=false;
            installStatus.textContent=text("installPending");
          }
        }else{
          installButton.hidden=false;
          installManual.hidden=false;
          installStatus.hidden=true;
        }
      }catch(error){
        console.error("Installation prompt failed",error);
        installButton.hidden=false;
        installManual.hidden=false;
        installStatus.hidden=false;
        installStatus.textContent=text("installError");
      }finally{
        installButton.disabled=false;
      }
    });

    window.addEventListener("appinstalled",showInstalled);
  }

  if("serviceWorker" in navigator&&window.location.protocol==="https:"){
    window.addEventListener("load",function(){
      navigator.serviceWorker.register("/sw.js").catch(function(error){
        console.error("Service worker registration failed",error);
      });
    });
  }
})();
