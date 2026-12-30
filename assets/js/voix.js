/* Conversation vocale gratuite : dictée du navigateur + lecture de la réponse. */
(function () {
  var form = document.getElementById("assistant-form");
  var mic = document.getElementById("assistant-voice");
  var realtime = document.getElementById("assistant-realtime");
  var status = document.getElementById("assistant-status");
  var list = document.getElementById("assistant-messages");
  var close = document.getElementById("assistant-close");
  if (!form || !mic || !status || !list) return;

  var synth = window.speechSynthesis;
  var spokenQuestion = false; // vrai après un clic sur le micro

  // La conversation OpenAI (payante) n'est plus proposée.
  if (realtime) realtime.style.display = "none";

  var PRIVACY = {
    fr: "Vos messages sont envoyés au service d’IA du site. La dictée vocale utilise le service de votre navigateur. Ne partagez aucune donnée personnelle.",
    en: "Your messages are sent to the site’s AI service. Voice dictation uses your browser’s service. Do not share personal information."
  };
  function updatePrivacy() {
    var note = document.querySelector(".assistant-privacy");
    var text = PRIVACY[window.siteLanguage || "fr"];
    if (note && text) note.textContent = text;
  }
  window.addEventListener("aibd-language-changed", function () { setTimeout(updatePrivacy, 0); });
  updatePrivacy();

  function stopReading() { if (synth) synth.cancel(); }

  mic.addEventListener("click", function () {
    spokenQuestion = true;
    if (!synth) return;
    stopReading();
    // Sur iPhone, la voix doit être activée par un clic.
    synth.speak(new SpeechSynthesisUtterance(" "));
  });
  if (close) close.addEventListener("click", stopReading);
  document.getElementById("assistant-input").addEventListener("input", function () { spokenQuestion = false; });

  // Dès que la dictée est terminée, la question part toute seule.
  new MutationObserver(function () {
    if (spokenQuestion && status.textContent === window.siteText("voiceReady")) form.requestSubmit();
  }).observe(status, { childList: true, characterData: true, subtree: true });

  // La réponse à une question posée à la voix est lue à voix haute.
  new MutationObserver(function (changes) {
    changes.forEach(function (change) {
      change.addedNodes.forEach(function (node) {
        if (!spokenQuestion || !node.classList || !node.classList.contains("assistant-message")) return;
        if (node.classList.contains("user")) return;
        spokenQuestion = false;
        var language = window.siteLanguage || "fr";
        if (!synth || language === "wo") return; // pas de voix wolof dans les navigateurs
        var text = node.textContent.replace(window.siteText("automaticReply"), "");
        var speech = new SpeechSynthesisUtterance(text);
        speech.lang = language === "en" ? "en-US" : "fr-FR";
        synth.cancel();
        synth.speak(speech);
      });
    });
  }).observe(list, { childList: true });
})();
