(function(){
  /* Textes ajoutés par la nouvelle présentation (le wolof reprend le français en attendant une traduction vérifiée) */
  var add={
    fr:{heroCta:"Déclarer un bagage perdu",heroCta2:"Suivre mon dossier",actLost:"J’ai perdu un bagage",actLostSub:"Déclaration en 4 étapes",actConfusedSub:"Deux bagages échangés par erreur",actTrackSub:"Avec votre code de suivi",stepYou:"Vos coordonnées",stepBag:"Votre bagage",stepLoss:"La perte",stepSend:"Vérifier et envoyer",next:"Continuer",back:"Retour",colorOther:"Autre couleur",optionalDetails:"Détails facultatifs (bus, justificatif)",reviewHint:"Vérifiez les informations, puis envoyez votre déclaration pour recevoir votre code de suivi.",inBus:"Dans un bus (précisez la ligne plus bas)",otherPlace:"Autre lieu (à préciser)",otherPlaceInput:"Précisez le lieu",timeLabel:"Heure de la perte (approximative)",gareContact:"Contact de cette gare :",lieuPlaceholder:"Ex. : gare Colobane, Guédiawaye…",lieuHint:"Tapez le nom d’une gare ou d’un terminus et choisissez dans la liste. Votre lieu n’y est pas ? Écrivez-le simplement.",topPhone:"Contactez-nous au :",topHours:"Lundi - Vendredi (08h - 17h)",footAbout:"Dem Dikk, opérateur public leader des transports terrestres au Sénégal et en Afrique de l’Ouest.",footHq:"Direction Générale",footHours:"Heures d’ouverture",footLinks:"Liens utiles",footSite:"Site officiel Dem Dikk",footOffers:"Offres de transport",footCopy:"© 2026 Dem Dikk. Service objets et bagages perdus."},
    en:{heroCta:"Report a lost bag",heroCta2:"Track my case",actLost:"I lost a bag",actLostSub:"Report in 4 steps",actConfusedSub:"Two bags swapped by mistake",actTrackSub:"With your tracking code",stepYou:"Your details",stepBag:"Your bag",stepLoss:"The loss",stepSend:"Review and send",next:"Continue",back:"Back",colorOther:"Other colour",optionalDetails:"Optional details (bus, supporting file)",reviewHint:"Check the details, then send your report to receive your tracking code.",inBus:"On a bus (give the line below)",otherPlace:"Other place (please specify)",otherPlaceInput:"Specify the place",timeLabel:"Time of loss (approximate)",gareContact:"Contact for this station:",lieuPlaceholder:"E.g. Colobane station, Guédiawaye…",lieuHint:"Type the name of a station or terminus and pick it from the list. Not listed? Just write the place.",topPhone:"Call us:",topHours:"Monday - Friday (8am - 5pm)",footAbout:"Dem Dikk, the leading public operator of land transport in Senegal and West Africa.",footHq:"Head Office",footHours:"Opening hours",footLinks:"Useful links",footSite:"Official Dem Dikk website",footOffers:"Transport offers",footCopy:"© 2026 Dem Dikk. Lost and found service."}
  };
  var t=window.siteTranslations;
  if(t){Object.keys(add.fr).forEach(function(k){t.fr[k]=add.fr[k];t.en[k]=add.en[k];t.wo[k]=add.fr[k]})}

  /* Textes d'explication mis à jour (le wolof garde sa version actuelle) */
  var over={
    fr:{actLost:"J’ai perdu un bagage ou un objet",stepBag:"Votre bagage ou objet",descriptionLabel:"Description du bagage ou de l’objet",heroText:"Un bagage ou un objet égaré dans un bus, un terminus ou une gare ? Déclarez-le en quelques minutes, puis suivez votre dossier avec un code de suivi.",serviceTitle:"Comment ça marche ?",serviceText:"Trois étapes simples pour déclarer votre bagage ou objet perdu et suivre l’avancement de votre dossier.",cardDescribeTitle:"Décrivez votre bagage ou objet",cardDescribeText:"Indiquez ses signes distinctifs : couleur, taille, marque. Une photo aide beaucoup à le reconnaître.",cardJourneyTitle:"Dites où et quand",cardJourneyText:"Choisissez la gare ou le terminus (ou écrivez le lieu), la date et l’heure approximative de la perte.",cardFormTitle:"Envoyez et suivez",cardFormText:"Vous recevez un code de suivi pour consulter l’avancement de votre dossier à tout moment."},
    en:{actLost:"I lost a bag or an item",stepBag:"Your bag or item",descriptionLabel:"Description of the bag or item",heroText:"Lost a bag or an item on a bus, at a terminus or a station? Report it in a few minutes, then follow your case with a tracking code.",serviceTitle:"How it works",serviceText:"Three simple steps to report your lost bag or item and follow the progress of your case.",cardDescribeTitle:"Describe your bag or item",cardDescribeText:"Give its distinctive features: colour, size, brand. A photo really helps to recognise it.",cardJourneyTitle:"Tell us where and when",cardJourneyText:"Choose the station or terminus (or write the place), the date and the approximate time of the loss.",cardFormTitle:"Send and follow",cardFormText:"You receive a tracking code to check the progress of your case at any time."}
  };
  if(t){Object.keys(over.fr).forEach(function(k){t.fr[k]=over.fr[k];t.en[k]=over.en[k]})}

var mainLanguageSelect=document.getElementById("language-select");if(mainLanguageSelect)mainLanguageSelect.dispatchEvent(new Event("change"));
  var card=document.getElementById("declare-card");
  var steps=[].slice.call(card.querySelectorAll(".step"));
  var marks=[].slice.call(card.querySelectorAll(".progress li"));
  var type=document.getElementById("declaration-type");
  var current=1;
  var lieu=document.getElementById("lieu");

  /* Lieu : champ avec suggestions filtrées pendant la frappe */
  var G=[
    {fr:"Dakar et banlieue",en:"Dakar and suburbs",items:[["AIBD","AIBD (Aéroport Blaise Diagne)"],["Aéroport Léopold Sédar Senghor (Yoff)"],["HLM GRAND YOFF","Terminus HLM Grand Yoff"],["Terminus Liberté 5 (Dieuppeul)"],["Gare de Colobane"],["Terminus Liberté 6"],["Terminus Leclerc"],["Terminus Palais 1"],["Terminus Palais 2"],["Terminus Ouakam"],["Terminus Parcelles Assainies (Unité 17)"],["TERMINUS GUEDIAWAYE","Terminus Guédiawaye"],["Terminus Daroukhane"],["Terminus Thiaroye"],["Terminus Keur Massar"],["Terminus Jaxaay"],["Terminus Rufisque"],["Terminus Almadies"],["Terminus Camp Vert"],["Terminus Malika"],["Terminus Mbao"],["Terminus Yenne"],["Gare routière des Baux Maraîchers (Bountou Pikine)"],["Dans un bus","Dans un bus (précisez la ligne plus bas)","On a bus (give the line below)"]]},
    {fr:"Régions (Sénégal Dem Dikk)",en:"Regions (Sénégal Dem Dikk)",items:[["Gare de Fatick","","","78 620 04 07"],["Gare de Podor","","","78 620 04 02"],["Gare de Ndioum","","","78 620 04 03"],["Gare de Kédougou","","","77 385 32 61"],["Gare de Louga","","","77 848 02 40"],["Gare de Diourbel","","","77 848 02 36"],["Gare de Thiès"],["Gare de Matam / Ourossogui","","","78 620 04 04"],["Gare de Mbour","","","78 620 04 12"],["Gare de Tambacounda","","","78 620 04 11"],["Gare de Saint-Louis","","","78 620 04 01"],["Gare de Kaolack","","","78 620 04 08"],["Gare de Ziguinchor","","","78 620 04 09"],["Gare de Vélingara","","","78 460 43 37"],["Gare de Touba","","","78 620 04 06"],["Gare de Kolda","","","78 620 04 10"],["Gare de Tivaouane","","","78 620 04 05"],["Gare de Bignona","","","77 846 02 93"],["Gare de Sédhiou","","","78 460 43 35"],["Gare de Bakel","","","78 184 58 88"],["Gare de Kaffrine","","","77 589 36 28"],["Gare de Kidira"]]}
  ];
  var input=document.getElementById("lieu-saisie"),list=document.getElementById("lieu-liste"),info=document.getElementById("lieu-info");
  var shown=[],active=-1;
  function lang(){return window.siteLanguage==="en"?"en":"fr"}
  function norm(s){return s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase()}
  function label(it){return lang()==="en"&&it[2]?it[2]:(it[1]||it[0])}
  function setLieu(v,it){
    lieu.value=v;
    var tel=it&&it[3]||"";
    if(!tel){var low=norm(v);G.forEach(function(g){g.items.forEach(function(x){if(x[3]&&(norm(x[0])===low||norm(label(x))===low))tel=x[3]})})}
    info.hidden=!tel;
    if(tel)info.textContent=((t&&t[lang()])?t[lang()].gareContact:"")+" "+tel;
    lieu.dispatchEvent(new Event("change",{bubbles:true}));
  }
  function render(){
    var q=norm(input.value).split(/\s+/).filter(Boolean);
    list.textContent="";shown=[];active=-1;
    G.forEach(function(g){
      var rows=g.items.filter(function(it){var s=norm(label(it)+" "+it[0]);return q.every(function(w){return s.indexOf(w)>-1})});
      if(!rows.length)return;
      var h=document.createElement("li");h.className="grp";h.setAttribute("role","presentation");h.textContent=g[lang()];list.appendChild(h);
      rows.forEach(function(it){
        var li=document.createElement("li");li.className="opt";li.setAttribute("role","option");li.id="lieu-opt-"+shown.length;li.textContent=label(it);
        li.addEventListener("mousedown",function(e){e.preventDefault();pick(it)});
        list.appendChild(li);shown.push(it);
      });
    });
    if(!shown.length){var n=document.createElement("li");n.className="none";n.textContent=input.value?"« "+input.value+" »":"";list.appendChild(n);if(!input.value)return close()}
    open();
  }
  function open(){list.hidden=false;input.setAttribute("aria-expanded","true")}
  function close(){list.hidden=true;input.setAttribute("aria-expanded","false");input.removeAttribute("aria-activedescendant")}
  function pick(it){input.value=label(it);setLieu(it[0],it);close()}
  function mark(i){
    var o=list.querySelectorAll(".opt");
    [].forEach.call(o,function(x,k){x.setAttribute("aria-selected",String(k===i))});
    active=i;
    if(o[i]){input.setAttribute("aria-activedescendant",o[i].id);o[i].scrollIntoView({block:"nearest"})}
  }
  input.addEventListener("focus",render);
  input.addEventListener("input",function(){setLieu(input.value.trim());render()});
  input.addEventListener("keydown",function(e){
    if(e.key==="ArrowDown"){e.preventDefault();if(list.hidden)render();mark(Math.min(active+1,shown.length-1))}
    else if(e.key==="ArrowUp"){e.preventDefault();mark(Math.max(active-1,0))}
    else if(e.key==="Enter"&&!list.hidden&&active>-1){e.preventDefault();pick(shown[active])}
    else if(e.key==="Escape"){close()}
  });
  document.addEventListener("click",function(e){if(!e.target.closest(".combo"))close()});
  input.addEventListener("blur",function(){setTimeout(close,120)});
  window.addEventListener("aibd-language-changed",function(){if(!list.hidden)render()});


  function go(n,focus){
    current=n;
    steps.forEach(function(s){s.hidden=Number(s.getAttribute("data-step"))!==n});
    marks.forEach(function(m,i){
      m.classList.toggle("done",i+1<n);
      if(i+1===n)m.setAttribute("aria-current","step");else m.removeAttribute("aria-current");
    });
    card.setAttribute("data-step",String(n));
    if(n===4&&window.updateBagPreview)window.updateBagPreview();
    if(focus){
      var title=card.querySelector('.step[data-step="'+n+'"] .step-title');
      card.scrollIntoView({block:"start"});
      if(title)title.focus({preventScroll:true});
    }
  }
  function valid(n){
    var ids={1:["nom","tel"],2:["desc"],3:["lieu-saisie","date-perte","time-slot"]}[n]||[];
    if(n===2&&type.value==="confused")ids=ids.concat("taken-description");
    for(var i=0;i<ids.length;i++){
      var el=document.getElementById(ids[i]);
      if(el&&!el.checkValidity()){el.reportValidity();return false}
    }
    return true;
  }
  card.addEventListener("click",function(e){
    var b=e.target.closest("[data-next],[data-back]");
    if(!b)return;
    if(b.hasAttribute("data-next")){if(valid(current))go(current+1,true)}
    else go(current-1,true);
  });
  go(1,false);

  /* Type de signalement : boutons liés au menu d'origine */
  var seg=[].slice.call(card.querySelectorAll("[data-type]"));
  function syncType(){seg.forEach(function(b){b.setAttribute("aria-pressed",String(b.getAttribute("data-type")===type.value))})}
  function setType(v){type.value=v;type.dispatchEvent(new Event("change"));syncType()}
  seg.forEach(function(b){b.addEventListener("click",function(){setType(b.getAttribute("data-type"))})});
  type.addEventListener("change",syncType);
  document.getElementById("hero-lost").addEventListener("click",function(){setType("lost")});
  document.getElementById("cta-main").addEventListener("click",function(){setType("lost")});
  document.getElementById("hero-confused-report").addEventListener("click",function(){setType("confused")});
  syncType();

  /* Couleurs : pastilles liées au sélecteur d'origine */
  var colors=[["#111111","Noir","Black"],["#8c969b","Gris","Grey"],["#ffffff","Blanc","White"],["#1f4fa8","Bleu","Blue"],["#c62828","Rouge","Red"],["#2e7d32","Vert","Green"],["#f2c200","Jaune","Yellow"],["#6d4c41","Marron","Brown"],["#d86a9a","Rose","Pink"],["#6a3fa0","Violet","Purple"]];
  var box=document.getElementById("color-swatches");
  var unknown=document.getElementById("color-unknown");
  var picker=document.getElementById("baggage-color");
  colors.forEach(function(c){
    var b=document.createElement("button");
    b.type="button";b.className="swatch";b.style.backgroundColor=c[0];b.setAttribute("data-hex",c[0]);
    b.addEventListener("click",function(){
      unknown.checked=false;unknown.dispatchEvent(new Event("change"));
      picker.value=c[0];picker.dispatchEvent(new Event("input"));
      refreshColors();
    });
    box.appendChild(b);
  });
  function refreshColors(){
    [].slice.call(box.children).forEach(function(b,i){
      var on=!unknown.checked&&picker.value.toLowerCase()===b.getAttribute("data-hex");
      b.setAttribute("aria-pressed",String(on));
      b.setAttribute("aria-label",window.siteLanguage==="en"?colors[i][2]:colors[i][1]);
    });
  }
  function showSwatchName(){
    var chosen=[].slice.call(box.children).filter(function(b){return b.getAttribute("aria-pressed")==="true"})[0];
    var label=document.getElementById("swatch-name");
    if(label)label.textContent=(!unknown.checked&&chosen)?chosen.getAttribute("aria-label"):"";
  }
  unknown.addEventListener("change",function(){refreshColors();showSwatchName()});
  picker.addEventListener("input",function(){refreshColors();showSwatchName()});
  window.addEventListener("aibd-language-changed",refreshColors);
  refreshColors();showSwatchName();

  /* Langue rapide dans l'en-tête, synchronisée avec le panneau de réglages */
  var quick=document.getElementById("language-quick");
  var full=document.getElementById("language-select");
  quick.value=full.value;
  quick.addEventListener("change",function(){full.value=quick.value;full.dispatchEvent(new Event("change",{bubbles:true}))});
  window.addEventListener("aibd-language-changed",function(){quick.value=full.value});


  /* Fiche : afficher la couleur seule (pastille), sans le code #RRGGBB */
  var oc=document.getElementById("o-color");
  function flagHex(){oc.classList.toggle("is-hex",/^#[0-9a-f]{6}$/i.test(oc.textContent.trim()))}
  new MutationObserver(flagHex).observe(oc,{childList:true,characterData:true,subtree:true});
  flagHex();

  /* Date : pas de date dans le futur */
  document.getElementById("date-perte").max=new Date().toISOString().slice(0,10);

  /* Après l'envoi, amener le code de suivi à l'écran */
  var created=document.getElementById("created-tracking");
  new MutationObserver(function(){if(!created.hidden)created.scrollIntoView({block:"center"})}).observe(created,{attributes:true,attributeFilter:["hidden"]});
})();
