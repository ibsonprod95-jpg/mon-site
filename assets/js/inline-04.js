(function(){
  var ids=["nom","tel","desc","tkt"];
  var colorInput=document.getElementById("baggage-color");
  var colorUnknown=document.getElementById("color-unknown");
  function maj(){
    ids.forEach(function(i){
      document.getElementById("o-"+i).textContent=document.getElementById(i).value.trim()||"—";
    });
    var colorValue=colorUnknown.checked?"":colorInput.value.toUpperCase();
    var swatchButton=colorValue&&document.querySelector('.swatch[data-hex="'+colorInput.value.toLowerCase()+'"]');
    document.getElementById("o-color").textContent=swatchButton?(swatchButton.getAttribute("aria-label")||colorValue):(colorValue||window.siteText("notSpecified"));
    var colorSwatch=document.getElementById("o-color-swatch");
    colorSwatch.hidden=!colorValue;
    if(colorValue)colorSwatch.style.backgroundColor=colorValue;
    var lieu=document.getElementById("lieu").value;
    var datePerte=document.getElementById("date-perte").value;
    var locale=window.siteLanguage==="en"?"en-GB":window.siteLanguage==="wo"?"wo-SN":"fr-FR";
    var dateAffichee=datePerte
      ?new Date(datePerte+"T00:00:00").toLocaleDateString(locale)
      :"";
    document.getElementById("o-lieu").textContent=[lieu,dateAffichee].filter(Boolean).join(" · ")||"—";
    document.getElementById("o-time-slot").textContent=document.getElementById("time-slot").value||"—";
  }
  window.updateBagPreview=maj;
  ids.forEach(function(i){document.getElementById(i).addEventListener("input",maj)});
  colorUnknown.addEventListener("change",function(){colorInput.disabled=colorUnknown.checked;maj()});
  colorInput.addEventListener("input",maj);
  window.addEventListener("aibd-language-changed",maj);
  document.getElementById("lieu").addEventListener("change",maj);
  document.getElementById("date-perte").addEventListener("input",maj);
  document.getElementById("time-slot").addEventListener("change",maj);
  document.getElementById("tkt").addEventListener("change",maj);
  colorInput.disabled=colorUnknown.checked;
  document.getElementById("ticket").addEventListener("change",function(e){
    var file=e.target.files&&e.target.files[0];
    var preview=document.getElementById("ph2");
    var status=document.getElementById("file-status");
    status.textContent="";
    preview.replaceChildren();
    delete preview.dataset.fileName;
    if(!file){
      preview.textContent=window.siteText("noFile");
      return;
    }
    if(file.size>15*1024*1024){
      e.target.value="";
      preview.textContent=window.siteText("noFile");
      status.textContent=window.siteText("fileTooLarge");
      return;
    }
    preview.dataset.fileName=file.name;
    preview.textContent=file.name+" ("+Math.ceil(file.size/1024)+" Ko)";
    if(file.type.startsWith("image/")){
      var reader=new FileReader();
      reader.onload=function(){
        var image=new Image();
        image.alt=window.siteText("attachmentPreviewAlt");
        image.src=reader.result;
        preview.prepend(image);
      };
      reader.onerror=function(){status.textContent=window.siteText("badPhoto")};
      reader.readAsDataURL(file);
    }
  });
  document.getElementById("exp").addEventListener("click",function(){
    var locale=window.siteLanguage==="en"?"en-GB":window.siteLanguage==="wo"?"wo-SN":"fr-FR";
    var d=new Date(), ref=window.siteText("refPrefix")+d.getFullYear()+("0"+(d.getMonth()+1)).slice(-2)+("0"+d.getDate()).slice(-2)+"-"+Math.floor(1000+Math.random()*9000)+window.siteText("refEdited")+d.toLocaleDateString(locale);
    document.getElementById("ref").textContent=ref;
    window.print();
  });
  maj();
})();
