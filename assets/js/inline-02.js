(function(){
  var copy={
    fr:{submitTitle:"Enregistrer ma déclaration en ligne",submitIntro:"Pour obtenir un code de suivi, envoyez les renseignements ci-dessus au service. Seules les images peuvent être jointes au suivi en ligne. Pour les autres fichiers, exportez la fiche PDF et transmettez le fichier original séparément.",consentText:"J’accepte l’enregistrement de mes coordonnées et des informations de ma déclaration pour son traitement. Je comprends que le code de suivi est confidentiel et ne pourra pas être récupéré si je le perds.",submitButton:"Envoyer et créer mon suivi",trackTitle:"Suivre ma déclaration",trackIntro:"Saisissez le code de suivi reçu après votre déclaration pour consulter le dossier.",trackingCodeLabel:"Code de suivi",trackButton:"Consulter le dossier",working:"Envoi en cours…",loading:"Recherche du dossier…",missingFields:"Veuillez remplir votre nom, téléphone, description, lieu, date de perte et créneau horaire.",needConsent:"Veuillez accepter l’enregistrement des données avant l’envoi.",genericError:"Une erreur est survenue. Veuillez réessayer.",created:"Déclaration enregistrée. Conservez ce code : il ne sera affiché qu’une seule fois.",trackingResult:"Dossier enregistré",status:"Statut",updated:"Dernière mise à jour",history:"Historique du dossier",noHistory:"Aucun historique pour le moment.",note:"Message du service",photos:"Fichiers joints",baggagePhoto:"Photo du bagage",ticketPhoto:"Justificatif",badPhoto:"Impossible de lire ce fichier.",largePhoto:"Choisissez une image de moins de 15 Mo pour pouvoir la joindre.",submitError:"Impossible d’enregistrer la déclaration.",notFound:"Dossier introuvable ou codes incorrects.",received:"Reçu",searching:"Recherche en cours",found:"Bagage retrouvé",closed:"Dossier clôturé"},
    en:{submitTitle:"Submit a report online",submitIntro:"Send the details above to the service to receive a tracking code. Only images can be attached to online tracking. For other file types, export the PDF form and send the original file separately.",consentText:"I agree to storing my contact details and report information for processing and follow-up. I understand the tracking code cannot be recovered if I lose it.",submitButton:"Submit and create tracking",trackTitle:"Track my report",trackIntro:"Enter the tracking code you received after submitting your report to view it.",trackingCodeLabel:"Tracking code",trackButton:"View report",working:"Submitting…",loading:"Looking up your report…",missingFields:"Enter your name, phone number, description, location, date of loss and time slot.",needConsent:"Please agree to data storage before submitting.",genericError:"Something went wrong. Please try again.",created:"Report saved. Keep this code safe: it will only be shown once.",trackingResult:"Report saved",status:"Status",updated:"Last updated",history:"Report history",noHistory:"No history yet.",note:"Service message",photos:"Attached files",baggagePhoto:"Baggage photo",ticketPhoto:"Supporting file",badPhoto:"Could not read this file.",largePhoto:"Choose an image smaller than 15 MB to attach it.",submitError:"Could not save your report.",notFound:"Report not found or codes are incorrect.",received:"Received",searching:"Search in progress",found:"Baggage found",closed:"Case closed"},
    wo:{submitTitle:"Yónnee kayit ci internet",submitIntro:"Yónnee xibaar yi ci kaw ngir jot kodu toppandoo. Foto yi amul solo te ñu mën nañu leen yónnee ak kayit bi.",consentText:"Nangu naa ñu denc sama koont ak xibaar yi ci kayit bi ngir liggéey ak toppandoo ko. Xam naa ne mëneesula delloo kodu sir bi bu ma ko réeree.",submitButton:"Yónnee te sos toppandoo",trackTitle:"Toppandoo sama kayit",trackIntro:"Dugalal kodu sir bi nga jot gannaaw bi nga yónnee kayit bi ngir gis ko.",trackingCodeLabel:"Kodu toppandoo",trackingSecretLabel:"Kodu sir",trackButton:"Seet dosiye bi",working:"Mi ngi yónnee…",loading:"Mi ngi seet dosiye bi…",missingFields:"Dugalal sa tur, nimero telefon, melokaan, fu mu réer, bés bi ak waxtu bi.",needConsent:"Nangul denc xibaar yi bala ngay yónnee.",genericError:"Am na jafe-jafe. Jéemaatal.",created:"Kayit bi denc nañu ko. Dencal kodu toppandoo bi ci sir: kenn du la ko wone beneen yoon.",secretLabel:"Kodu sir (denc ko ci sir)",trackingResult:"Kayit bi denc nañu ko",status:"Taxawaay",updated:"Yeesal bu mujj",history:"Taarixu dosiye bi",noHistory:"Amagul taarix.",note:"Bataaxalu sarwiis bi",photos:"Foto yi",baggagePhoto:"Foto yëkkatu bi",ticketPhoto:"Foto tikke bi",badPhoto:"Mëneesula jàng foto bi.",largePhoto:"Tànnal nataal bu ndaw lu ëpp 15 Mo ngir yokk ko.",submitError:"Mëneesula denc kayit bi.",notFound:"Dosiye bi amul walla kode yi jubul.",received:"Jot nañu ko",searching:"Seet mi ngi dox",found:"Gis nañu yëkkatu bi",closed:"Dosiye bi tëj nañu ko"}
  };
  copy.fr.submitIntro="Si le suivi en ligne est activé, seules les images peuvent être jointes à la déclaration. Pour les autres formats, exportez la fiche PDF puis envoyez le fichier original séparément au service.";
  copy.en.submitIntro="If online tracking is enabled, only images can be attached to a report. For other file types, export the PDF form and send the original file to the service separately.";
  copy.wo.submitIntro="Su fekkee toppandoo bi dox na, nataal rekk lañu mën a yokk ci kayit bi. Ngir yeneen format, génneel kayit PDF bi te yónnee dencukaay bi ci boppam ci sarwiis bi.";
  copy.fr.onlineFileUnsupported="Ce format ne peut pas être envoyé avec le suivi en ligne. Exportez la fiche PDF et transmettez le fichier original séparément au service.";
  copy.en.onlineFileUnsupported="This file type cannot be sent with online tracking. Export the PDF form and send the original file to the service separately.";
  copy.wo.onlineFileUnsupported="Mëneesula yónnee format bii ak toppandoo bi. Génneel kayit PDF bi te yónnee dencukaay bi ci sarwiis bi.";
  copy.fr.badPhoto="Impossible de lire ce fichier.";
  copy.en.badPhoto="Could not read this file.";
  copy.wo.badPhoto="Mëneesula jàng dencukaay bii.";
  copy.fr.serviceNotReady="Le suivi doit être configuré dans Supabase avant utilisation.";
  copy.en.serviceNotReady="Online tracking must be configured in Supabase before use.";
  copy.wo.serviceNotReady="War nañu jëfandikoo Supabase ngir toppandoo bi dox.";
  copy.fr.localPreviewUnavailable="En aperçu local, le suivi en ligne est désactivé. Ouvrez le site publié pour envoyer ou consulter une déclaration.";
  copy.en.localPreviewUnavailable="Online tracking is disabled in local preview. Open the published site to submit or view a report.";
  copy.wo.localPreviewUnavailable="Toppandoo bi doxul ci seetlu local. Ubbi site bi ñu siiwal ngir yónnee walla seet kayit.";
  copy.fr.privacyHeading="Informations sur le traitement des données";
  copy.en.privacyHeading="Information about personal data";
  copy.wo.privacyHeading="Xibaar ci denc xibaar yi";
  copy.fr.consentText="J’accepte l’enregistrement de mes coordonnées et des renseignements de cette déclaration pour son traitement et son suivi. Je comprends que le code privé est nécessaire pour accéder au dossier et que mes deux codes ne pourront pas être récupérés si je les perds.";
  copy.en.consentText="I agree to storing my contact details and report information for processing and follow-up. I understand the private code is needed to access the report and neither code can be recovered if I lose it.";
  copy.wo.consentText="Nangu naa ñu denc sama koont ak xibaar yi ci kayit bi ngir liggéey ak toppandoo ko. Kodu sir bi laaj na ngir jot ci dosiye bi, te mëneesula delloo ñaari kode yi bu ma leen réeree.";
  copy.fr.trackIntro="Saisissez le code de suivi reçu après votre déclaration pour consulter le dossier.";
  copy.en.trackIntro="Enter the tracking code you received after submitting your report to view it.";
  copy.wo.trackIntro="Dugalal kodu sir bi nga jot gannaaw bi nga yónnee kayit bi ngir gis ko.";
  copy.fr.created="Déclaration enregistrée. Conservez cette référence confidentielle : elle ne sera affichée qu’une seule fois.";
  copy.en.created="Report saved. Keep this reference private: it will only be shown once.";
  copy.wo.created="Kayit bi denc nañu ko. Dencal kodu toppandoo bi ci sir: kenn du la ko wone beneen yoon.";
  copy.fr.navReport="Signaler un bagage";
  copy.en.navReport="Report baggage";
  copy.wo.navReport="Yónnee xibaar ci yëkkatu";
  copy.fr.navTracking="Suivre une déclaration";
  copy.en.navTracking="Track a report";
  copy.wo.navTracking="Toppandoo kayit";
  copy.fr.lostTimeSlot="Heure de la perte (approximative)";
  copy.en.lostTimeSlot="Time of loss (approximate)";
  copy.wo.lostTimeSlot="Waxtu bi";
  Object.assign(copy.fr,{
    created:"Déclaration enregistrée. Conservez les deux codes ci-dessous : ils ne seront affichés qu’une seule fois.",
    codesTitle:"Vos deux codes de suivi",
    trackingCodeLabel:"Code de suivi",
    trackingSecretLabel:"Code privé",
    trackingCodeHelp:"Ce code identifie votre dossier. Il ne suffit pas à l’ouvrir.",
    privateCodeLabel:"Code privé (confidentiel)",
    privateCodeHelp:"Ce code donne accès à votre dossier. Gardez-le séparément et ne le partagez qu’avec une personne de confiance.",
    trackingSecretPlaceholder:"Votre code privé",
    copyTrackingCode:"Copier les deux codes",
    trackingCodeCopied:"Les deux codes ont été copiés.",
    trackingCodeCopyError:"Copie impossible. Sélectionnez les deux codes affichés pour les copier manuellement.",
    trackNow:"Consulter mon dossier maintenant",
    shareTrackingCodeButton:"Partager mes deux codes",
    trackingCodeShareTitle:"Codes de suivi de ma déclaration Dem Dikk",
    trackingCodeShareText:"Dem Dikk — Code de suivi : {code}\nCode privé : {privateCode}\nConsultez le dossier : {url}\nGardez ces codes confidentiels.",
    trackingCodeShared:"Les deux codes ont été partagés.",
    trackingCodeShareCopied:"Les deux codes et le lien ont été copiés. Vous pouvez les coller dans votre message.",
    trackingCodeShareError:"Le partage a échoué. Réessayez ou copiez les deux codes affichés.",
    trackIntro:"Saisissez le code de suivi et le code privé reçus après votre déclaration."
  });
  Object.assign(copy.en,{
    created:"Report saved. Keep both codes below: they will only be shown once.",
    codesTitle:"Your two tracking codes",
    trackingCodeLabel:"Tracking code",
    trackingSecretLabel:"Private code",
    trackingCodeHelp:"This code identifies your report. It cannot open the report by itself.",
    privateCodeLabel:"Private code (confidential)",
    privateCodeHelp:"This code gives access to your report. Keep it separate and share it only with someone you trust.",
    trackingSecretPlaceholder:"Your private code",
    copyTrackingCode:"Copy both codes",
    trackingCodeCopied:"Both codes were copied.",
    trackingCodeCopyError:"Could not copy. Select both codes above to copy them manually.",
    trackNow:"View my report now",
    shareTrackingCodeButton:"Share both codes",
    trackingCodeShareTitle:"Dem Dikk report tracking codes",
    trackingCodeShareText:"Dem Dikk — Tracking code: {code}\nPrivate code: {privateCode}\nView the report: {url}\nKeep these codes confidential.",
    trackingCodeShared:"Both codes were shared.",
    trackingCodeShareCopied:"Both codes and the link were copied. You can paste them into your message.",
    trackingCodeShareError:"Sharing failed. Try again or copy both codes shown.",
    trackIntro:"Enter the tracking code and private code you received after submitting your report."
  });
  Object.assign(copy.wo,{
    created:"Kayit bi denc nañu ko. Jëfandikool kodu toppandoo bi ci suuf ngir seet sa kayit.",
    privateCodeLabel:"Sa kodu toppandoo (bu sutura)",
    privateCodeHelp:"Kodu bii dafay may jot ci sa dosiye. Séddoo ko rekk ak nit ku nga wóolu.",
    copyTrackingCode:"Kopiye kodu toppandoo bi",
    trackingCodeCopied:"Kopiye nañu kodu bi. Denc ko ci sir.",
    trackingCodeCopyError:"Mëneesula kopiye. Tànnal ñaari kode yi ci kaw ngir kopiye leen.",
    trackNow:"Seetal sama kayit léegi",
    shareTrackingCodeButton:"Yónnee ñaari kode yi",
    trackingCodeShareTitle:"Kodu toppandoo sama kayitu Dem Dikk",
    trackingCodeShareText:"Dem Dikk — Kodu toppandoo: {code}\nSeetal dosiye bi: {url}\nMoytul: kodu bii dafay may jot ci dosiye bi. Séddoo ko rekk ak nit ku nga wóolu.",
    trackingCodeShared:"Yónnee nañu ñaari kode yi.",
    trackingCodeShareCopied:"Kopiye nañu ñaari kode yi ak link bi. Mën nga leen dugal ci sa bataaxal.",
    trackingCodeShareError:"Yónnee bi antuwul. Jéemaatal walla kopiyel ñaari kode yi.",
    trackIntro:"Dugalal kodu sir bi nga jot gannaaw bi nga yónnee kayit bi ngir gis ko."
  });
  Object.assign(copy.wo,{
    codesTitle:"Sa ñaari kode toppandoo",
    trackingCodeLabel:"Kodu toppandoo",
    trackingSecretLabel:"Kodu sir",
    trackingCodeHelp:"Kodu bii dafay xam sa dosiye. Mëneesula ubbi dosiye bi ak moom rekk.",
    privateCodeLabel:"Kodu sir (bu sutura)",
    privateCodeHelp:"Kodu bii dafay may jot ci sa dosiye. Denc ko ci sir te séddoo ko rekk ak nit ku nga wóolu.",
    trackingSecretPlaceholder:"Sa kodu sir",
    copyTrackingCode:"Kopiye ñaari kode yi",
    trackingCodeCopied:"Kopiye nañu ñaari kode yi.",
    trackingCodeShareText:"Dem Dikk — Kodu toppandoo: {code}\nKodu sir: {privateCode}\nSeetal dosiye bi: {url}\nDencal kode yi ci sir.",
    trackIntro:"Dugalal kodu toppandoo ak kodu sir yi nga jot gannaaw bi nga yónnee kayit bi."
  });
  Object.assign(copy.fr,{trackingKicker:"Code de suivi",trackingCodePlaceholder:"Votre code de suivi"});
  Object.assign(copy.en,{trackingKicker:"Tracking code",trackingCodePlaceholder:"Your tracking code"});
  Object.assign(copy.wo,{trackingKicker:"Kodu toppandoo",trackingCodePlaceholder:"Sa kodu toppandoo"});
  Object.assign(copy.fr,{baggagePhotoUploadLabel:"Photo de votre bagage (facultatif)",takenBaggagePhotoUploadLabel:"Photo du bagage pris par erreur (facultatif)",imageUploadHelp:"Ajoutez une photo pour aider le service à reconnaître le bagage.",takenBaggagePhoto:"Photo du bagage pris par erreur"});
  Object.assign(copy.en,{baggagePhotoUploadLabel:"Photo of your baggage (optional)",takenBaggagePhotoUploadLabel:"Photo of the bag taken by mistake (optional)",imageUploadHelp:"Add a photo to help the service identify the bag.",takenBaggagePhoto:"Photo of the bag taken by mistake"});
  Object.assign(copy.wo,{baggagePhotoUploadLabel:"Nataalu sa yëkkatu (amul solo)",takenBaggagePhotoUploadLabel:"Nataalu yëkkatu bi ñu jël ci njuumte (amul solo)",imageUploadHelp:"Yokk nataal ngir sarwiis bi mën xam yëkkatu bi.",takenBaggagePhoto:"Nataalu yëkkatu bi ñu jël ci njuumte"});
  Object.assign(copy.fr,{reportTypeLabel:"Type de signalement",reportConfused:"Signaler un bagage confondu",lostOption:"Bagage perdu",confusedOption:"Bagage confondu",takenDescriptionLabel:"Description du bagage pris par erreur",takenDescriptionPlaceholder:"Ex. : sac bleu à roulettes, poignée noire",missingConfusedFields:"Décrivez aussi le bagage pris par erreur.",reportedBag:"Votre bagage",takenBag:"Bagage pris par erreur"});
  Object.assign(copy.en,{reportTypeLabel:"Report type",reportConfused:"Report a mixed-up bag",lostOption:"Lost baggage",confusedOption:"Mixed-up baggage",takenDescriptionLabel:"Description of the bag taken by mistake",takenDescriptionPlaceholder:"E.g. blue wheeled bag with a black handle",missingConfusedFields:"Please also describe the bag taken by mistake.",reportedBag:"Your baggage",takenBag:"Bag taken by mistake"});
  Object.assign(copy.wo,{reportTypeLabel:"Xeetu kayit",reportConfused:"Yónnee xibaar ci yëkkatu ju ñu jaxasoo",lostOption:"Yëkkatu réer",confusedOption:"Yëkkatu ju ñu jaxasoo",takenDescriptionLabel:"Melokaanu yëkkatu bi ñu jël ci njuumte",takenDescriptionPlaceholder:"Misaal: saaku bu bul, ak rotiir",missingConfusedFields:"Waxal it ni yëkkatu bi ñu jël ci njuumte mel.",reportedBag:"Sa yëkkatu",takenBag:"Yëkkatu bi ñu jël ci njuumte"});
  var statusNames={received:"received",searching:"searching",found:"found",closed:"closed"};
  var submitButton=document.getElementById("submit-declaration");
  var declarationCreated=false;
  var submitStatus=document.getElementById("submit-status");
  var createdResult=document.getElementById("created-tracking");
  var trackForm=document.getElementById("track-form");
  var trackButton=document.getElementById("track-button");
  var trackStatus=document.getElementById("track-status");
  var trackResult=document.getElementById("track-result");

  function text(key){
    var language=window.siteLanguage||"fr";
    return (copy[language]&&copy[language][key])||copy.fr[key]||key;
  }
  async function shareTrackingCode(trackingCode,accessSecret,status){
    var title=text("trackingCodeShareTitle");
    var shareUrl=window.location.origin==="null"?window.location.href.split("#")[0]:window.location.origin+"/";
    var message=text("trackingCodeShareText")
      .replace("{code}",trackingCode)
      .replace("{privateCode}",accessSecret)
      .replace("{url}",shareUrl);
    try{
      if(typeof navigator.share==="function"){
        await navigator.share({title:title,text:message});
        status.classList.remove("error");
        status.textContent=text("trackingCodeShared");
        return;
      }
      if(!navigator.clipboard||typeof navigator.clipboard.writeText!=="function")throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(message);
      status.classList.remove("error");
      status.textContent=text("trackingCodeShareCopied");
    }catch(error){
      if(error&&error.name==="AbortError")return;
      status.classList.add("error");
      status.textContent=text("trackingCodeShareError");
    }
  }
  function appendPrivateTrackingCode(container,trackingCode,accessSecret){
    var section=document.createElement("section");
    section.className="private-tracking-code";
    var label=document.createElement("strong");
    label.textContent=text("codesTitle");
    var help=document.createElement("p");
    help.textContent=text("trackingCodeHelp");
    var trackingLabel=document.createElement("strong");
    trackingLabel.textContent=text("trackingCodeLabel");
    var code=document.createElement("code");
    code.textContent=trackingCode;
    code.setAttribute("aria-label",text("trackingCodeLabel"));
    var secretHelp=document.createElement("p");
    secretHelp.textContent=text("privateCodeHelp");
    var secretLabel=document.createElement("strong");
    secretLabel.textContent=text("privateCodeLabel");
    var secretCode=document.createElement("code");
    secretCode.textContent=accessSecret;
    secretCode.setAttribute("aria-label",text("privateCodeLabel"));
    var actions=document.createElement("div");
    actions.className="tracking-code-actions";
    var copyButton=document.createElement("button");
    copyButton.type="button";
    copyButton.className="btn quiet";
    copyButton.textContent=text("copyTrackingCode");
    var trackNowButton=document.createElement("button");
    trackNowButton.type="button";
    trackNowButton.className="btn primary";
    trackNowButton.textContent=text("trackNow");
    var shareButton=document.createElement("button");
    shareButton.type="button";
    shareButton.className="btn quiet";
    shareButton.textContent=text("shareTrackingCodeButton");
    var status=document.createElement("p");
    status.className="tracking-status";
    status.setAttribute("role","status");
    status.setAttribute("aria-live","polite");
    copyButton.addEventListener("click",async function(){
      try{
        if(!navigator.clipboard||typeof navigator.clipboard.writeText!=="function")throw new Error("Clipboard unavailable");
        await navigator.clipboard.writeText(text("trackingCodeLabel")+": "+trackingCode+"\n"+text("privateCodeLabel")+": "+accessSecret);
        status.classList.remove("error");
        status.textContent=text("trackingCodeCopied");
      }catch(error){
        status.classList.add("error");
        status.textContent=text("trackingCodeCopyError");
      }
    });
    trackNowButton.addEventListener("click",function(){
      document.getElementById("tracking-code").value=trackingCode;
      document.getElementById("tracking-secret").value=accessSecret;
      document.getElementById("suivi").scrollIntoView({behavior:"smooth",block:"start"});
      trackButton.click();
    });
    shareButton.addEventListener("click",function(){shareTrackingCode(trackingCode,accessSecret,status)});
    actions.append(copyButton,shareButton,trackNowButton);
    section.append(label,help,trackingLabel,code,secretLabel,secretCode,secretHelp,actions,status);
    container.appendChild(section);
  }
  function applyLanguage(){
    document.querySelectorAll("[data-track-key]").forEach(function(element){
      element.textContent=text(element.getAttribute("data-track-key"));
    });
    document.getElementById("tracking-code").setAttribute("aria-label",text("trackingCodeLabel"));
    document.getElementById("tracking-secret").setAttribute("aria-label",text("trackingSecretLabel"));
    document.querySelectorAll("[data-track-placeholder]").forEach(function(element){element.placeholder=text(element.getAttribute("data-track-placeholder"))});
  }
  window.addEventListener("aibd-language-changed",applyLanguage);
  applyLanguage();
  var declarationType=document.getElementById("declaration-type");
  var takenBaggageWrap=document.getElementById("taken-baggage-wrap");
  function updateDeclarationType(){takenBaggageWrap.hidden=declarationType.value!=="confused";document.getElementById("taken-description").required=declarationType.value==="confused"}
  declarationType.addEventListener("change",updateDeclarationType);
  document.getElementById("hero-confused-report").addEventListener("click",function(){declarationType.value="confused";updateDeclarationType()});
  window.addEventListener("aibd-language-changed",applyLanguage);
  updateDeclarationType();

  var declarationFunctionUrl="https://yivapnpnitcrwcyuqqze.supabase.co/functions/v1/declarations";
  var declarationPublishableKey="sb_publishable_L6V88nAo_rLmAqs3mIIK0A__-i7YuKD";
  var secureServiceOrigin=window.location.protocol==="https:"&&
    !["localhost","127.0.0.1","[::1]"].includes(window.location.hostname);

  function api(body){
    if(!secureServiceOrigin)return Promise.reject(new Error(text("localPreviewUnavailable")));
    return fetch(declarationFunctionUrl,{
      method:"POST",
      headers:{"Content-Type":"application/json","apikey":declarationPublishableKey},
      body:JSON.stringify(body)
    }).then(async function(response){
      var result;
      try{result=await response.json()}catch(error){throw new Error(text("genericError"))}
      if(!response.ok)throw new Error(result&&result.error||text("genericError"));
      return result;
    });
  }

  var healthRequest=0;
  function checkService(){
    var requestId=++healthRequest;
    api({action:"health",language:window.siteLanguage||"fr"}).then(function(result){
      if(requestId!==healthRequest)return;
      document.getElementById("declaration-privacy").textContent=result.privacyNotice;
      submitButton.disabled=declarationCreated;
      trackButton.disabled=false;
      submitStatus.textContent="";
      trackStatus.textContent="";
    }).catch(function(error){
      if(requestId!==healthRequest)return;
      submitButton.disabled=true;
      trackButton.disabled=true;
      document.getElementById("declaration-privacy").textContent="";
      var message=error.message||text("serviceNotReady");
      if(/configur|confidentialit/i.test(message))message=text("serviceNotReady");
      submitStatus.textContent=message;
      trackStatus.textContent=message;
    });
  }
  checkService();
  window.addEventListener("aibd-language-changed",checkService);

  function encodeImage(file){
    return new Promise(function(resolve,reject){
      if(file.size>15*1024*1024){reject(new Error(text("largePhoto")));return}
      var source=URL.createObjectURL(file);
      var image=new Image();
      image.onload=function(){
        URL.revokeObjectURL(source);
        if(!image.naturalWidth||!image.naturalHeight){reject(new Error(text("badPhoto")));return}
        var canvas=document.createElement("canvas");
        var context=canvas.getContext("2d");
        if(!context){reject(new Error(text("badPhoto")));return}
        var quality=0.82;
        var maxDimension=1500;
        function resize(){
          var scale=Math.min(1,maxDimension/Math.max(image.naturalWidth,image.naturalHeight));
          canvas.width=Math.max(1,Math.round(image.naturalWidth*scale));
          canvas.height=Math.max(1,Math.round(image.naturalHeight*scale));
          context.fillStyle="#ffffff";
          context.fillRect(0,0,canvas.width,canvas.height);
          context.drawImage(image,0,0,canvas.width,canvas.height);
        }
        resize();
        function encode(){
          canvas.toBlob(function(blob){
            if(!blob){reject(new Error(text("badPhoto")));return}
            if(blob.size>1024*1024){
              if(quality>0.46){quality-=0.12;encode();return}
              if(maxDimension>600){maxDimension=Math.max(600,Math.round(maxDimension*0.8));quality=0.78;resize();encode();return}
              reject(new Error(text("largePhoto")));
              return;
            }
            var reader=new FileReader();
            reader.onload=function(){resolve(reader.result)};
            reader.onerror=function(){reject(new Error(text("badPhoto")))};
            reader.readAsDataURL(blob);
          },"image/jpeg",quality);
        }
        encode();
      };
      image.onerror=function(){URL.revokeObjectURL(source);reject(new Error(text("badPhoto")))};
      image.src=source;
    });
  }

  function statusName(value){
    return text(statusNames[value]||"received");
  }

  function safeDate(value){
    var date=new Date(value);
    if(Number.isNaN(date.getTime()))return value||"";
    var locale={fr:"fr-FR",en:"en-GB",wo:"wo-SN"}[window.siteLanguage]||"fr-FR";
    return date.toLocaleString(locale);
  }

  function appendPhoto(container,url,label){
    if(typeof url!=="string")return;
    try{
      if(new URL(url).protocol!=="https:")return;
    }catch(error){return}
    var link=document.createElement("a");
    link.href=url;
    link.target="_blank";
    link.rel="noopener noreferrer";
    link.setAttribute("aria-label",label);
    var image=document.createElement("img");
    image.src=url;
    image.alt=label;
    link.appendChild(image);
    container.appendChild(link);
  }

  function updateBagPhotoPreview(inputId,previewId,altKey){
    var input=document.getElementById(inputId);
    var preview=document.getElementById(previewId);
    var file=input.files&&input.files[0];
    preview.replaceChildren();
    preview.hidden=!file;
    if(!file)return;
    if(!file.type.startsWith("image/")||file.size>15*1024*1024){
      input.value="";
      preview.hidden=true;
      submitStatus.textContent=file.size>15*1024*1024?text("largePhoto"):text("onlineFileUnsupported");
      return;
    }
    var image=document.createElement("img");
    image.alt=text(altKey);
    image.src=URL.createObjectURL(file);
    preview.appendChild(image);
  }
  document.getElementById("baggage-photo").addEventListener("change",function(){updateBagPhotoPreview("baggage-photo","baggage-photo-preview","baggagePhoto")});
  document.getElementById("taken-baggage-photo").addEventListener("change",function(){updateBagPhotoPreview("taken-baggage-photo","taken-baggage-photo-preview","takenBaggagePhoto")});

  function renderTracking(result){
    trackResult.replaceChildren();
    var card=document.createElement("article");
    card.className="tracking-card";
    var heading=document.createElement("h3");
    heading.textContent=text("trackingResult");
    card.appendChild(heading);
    if(result.declarationType==="confused"){
      var report=document.createElement("p");
      report.textContent=text("reportedBag")+": "+(result.description||"");
      card.appendChild(report);
      var taken=document.createElement("p");
      taken.textContent=text("takenBag")+": "+(result.takenDescription||"");
      card.appendChild(taken);
    }
    if(result.color){
      var color=document.createElement("p");
      color.className="tracking-color";
      var colorValue=String(result.color).trim().toLowerCase();
      var colorOption=[].slice.call(document.querySelectorAll("#color-swatches .swatch"))
        .find(function(option){return option.getAttribute("data-hex")===colorValue});
      var colorName=colorOption?colorOption.getAttribute("aria-label"):window.siteText("colorOther");
      var colorLabel=document.createElement("span");
      colorLabel.textContent=window.siteText("colorLabel")+": "+colorName;
      color.appendChild(colorLabel);
      if(/^#[0-9a-f]{6}$/i.test(colorValue)){
        var colorSwatch=document.createElement("span");
        colorSwatch.className="tracking-color-swatch";
        colorSwatch.style.backgroundColor=colorValue;
        colorSwatch.setAttribute("aria-hidden","true");
        color.appendChild(colorSwatch);
      }
      card.appendChild(color);
    }
    var current=document.createElement("p");
    current.textContent=text("status")+": "+statusName(result.status);
    card.appendChild(current);
    if(result.lostTimeSlot){
      var timeSlot=document.createElement("p");
      timeSlot.textContent=text("lostTimeSlot")+": "+result.lostTimeSlot;
      card.appendChild(timeSlot);
    }
    var updated=document.createElement("p");
    updated.textContent=text("updated")+": "+safeDate(result.updatedAt);
    card.appendChild(updated);
    var historyTitle=document.createElement("h4");
    historyTitle.textContent=text("history");
    card.appendChild(historyTitle);
    var history=document.createElement("ol");
    history.className="tracking-history";
    if(!Array.isArray(result.history)||!result.history.length){
      var empty=document.createElement("li");
      empty.textContent=text("noHistory");
      history.appendChild(empty);
    }else{
      result.history.forEach(function(entry){
        var item=document.createElement("li");
        item.appendChild(document.createTextNode(safeDate(entry.created_at)+" — "+statusName(entry.status)));
        if(entry.note){
          var note=document.createElement("p");
          note.textContent=text("note")+": "+entry.note;
          item.appendChild(note);
        }
        history.appendChild(item);
      });
    }
    card.appendChild(history);
    var photos=document.createElement("div");
    photos.className="tracking-photos";
    appendPhoto(photos,result.photos&&result.photos.baggage,text("baggagePhoto"));
    appendPhoto(photos,result.photos&&result.photos.takenBaggage,text("takenBaggagePhoto"));
    appendPhoto(photos,result.photos&&result.photos.ticket,text("ticketPhoto"));
    if(photos.childNodes.length){
      var photoHeading=document.createElement("h4");
      photoHeading.textContent=text("photos");
      card.appendChild(photoHeading);
      card.appendChild(photos);
    }
    trackResult.appendChild(card);
  }

  submitButton.addEventListener("click",async function(){
    var consent=document.getElementById("declaration-consent").checked;
    if(!consent){submitStatus.textContent=text("needConsent");return}
    var ticket=document.getElementById("ticket").files[0]||null;
    var baggagePhoto=document.getElementById("baggage-photo").files[0]||null;
    var takenBaggagePhoto=document.getElementById("taken-baggage-photo").files[0]||null;
    if(declarationType.value!=="confused")takenBaggagePhoto=null;
    if(ticket&&!ticket.type.startsWith("image/")){
      submitStatus.textContent=text("onlineFileUnsupported");
      document.getElementById("file-status").textContent=text("onlineFileUnsupported");
      return;
    }
    var fields={
      ownerName:document.getElementById("nom").value.trim(),
      phone:document.getElementById("tel").value.trim(),
      description:document.getElementById("desc").value.trim(),
      color:document.getElementById("color-unknown").checked?"":document.getElementById("baggage-color").value,
      location:document.getElementById("lieu").value,
      lostDate:document.getElementById("date-perte").value,
      lostTimeSlot:document.getElementById("time-slot").value,
      busNumber:document.getElementById("tkt").value.trim(),
      declarationType:declarationType.value,
      takenDescription:document.getElementById("taken-description").value.trim()
    };
    if(!fields.ownerName||!fields.phone||!fields.description||!fields.location||!fields.lostDate||!fields.lostTimeSlot){
      submitStatus.textContent=text("missingFields");return;
    }
    if(fields.declarationType==="confused"&&!fields.takenDescription){submitStatus.textContent=text("missingConfusedFields");return;}
    submitButton.disabled=true;
    submitStatus.textContent=text("working");
    document.getElementById("file-status").textContent="";
    createdResult.hidden=true;
    try{
      var result=await api({
        action:"submit",
        consent:consent,
        ownerName:fields.ownerName,
        phone:fields.phone,
        description:fields.description,
        color:fields.color,
        location:fields.location,
        lostDate:fields.lostDate,
        lostTimeSlot:fields.lostTimeSlot,
        busNumber:fields.busNumber,
        declarationType:fields.declarationType,
        takenDescription:fields.takenDescription,
        photo:baggagePhoto?await encodeImage(baggagePhoto):null,
        takenBaggagePhoto:takenBaggagePhoto?await encodeImage(takenBaggagePhoto):null,
        ticketPhoto:ticket?await encodeImage(ticket):null
      });
      createdResult.replaceChildren();
      var heading=document.createElement("h3");
      heading.textContent=text("created");
      createdResult.appendChild(heading);
      appendPrivateTrackingCode(createdResult,result.trackingCode,result.accessSecret);
      createdResult.hidden=false;
      declarationCreated=true;
      submitButton.disabled=true;
      submitStatus.textContent="";
      document.getElementById("declaration-consent").checked=false;
    }catch(error){
      submitStatus.textContent=error.message||text("submitError");
    }finally{
      submitButton.disabled=declarationCreated;
    }
  });

  trackForm.addEventListener("submit",async function(event){
    event.preventDefault();
    if(trackButton.disabled)return;
    trackButton.disabled=true;
    trackStatus.textContent=text("loading");
    trackResult.replaceChildren();
    try{
      var trackingCode=document.getElementById("tracking-code").value.trim();
      var accessSecret=document.getElementById("tracking-secret").value.trim();
      var result=await api({
        action:"track",
        trackingCode:trackingCode,
        accessSecret:accessSecret
      });
      renderTracking(result);
      trackStatus.textContent="";
    }catch(error){
      trackStatus.textContent=error.message||text("genericError");
    }finally{
      trackButton.disabled=false;
    }
  });
})();
