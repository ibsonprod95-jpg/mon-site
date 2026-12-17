(function(){
  var toggle=document.getElementById("assistant-toggle");
  var panel=document.getElementById("assistant-panel");
  var close=document.getElementById("assistant-close");
  var form=document.getElementById("assistant-form");
  var input=document.getElementById("assistant-input");
  var send=document.getElementById("assistant-send");
  var voiceButton=document.getElementById("assistant-voice");
  var realtimeButton=document.getElementById("assistant-realtime");
  var realtimeAudio=document.getElementById("assistant-realtime-audio");
  var messagesElement=document.getElementById("assistant-messages");
  var status=document.getElementById("assistant-status");
  var messages=[];
  var SpeechRecognition=window.SpeechRecognition||window.webkitSpeechRecognition;
  var recognition=SpeechRecognition?new SpeechRecognition():null;
  var isListening=false;
  var isSending=false;
  var voiceEnabled=document.getElementById("voice-setting").checked;
  var voicePrefix="";
  var realtimePeer=null;
  var realtimeStream=null;
  var realtimeChannel=null;
  var realtimeAttempt=0;
  var isRealtimeConnecting=false;
  voiceButton.disabled=!voiceEnabled;
  realtimeButton.disabled=!voiceEnabled;

  function updateRealtimeButton(){
    var active=Boolean(realtimePeer);
    var busy=active||isRealtimeConnecting;
    realtimeButton.textContent=window.siteText(active?"realtimeStop":"realtimeStart");
    realtimeButton.setAttribute("aria-pressed",String(active));
    realtimeButton.disabled=!voiceEnabled||isRealtimeConnecting||isListening||isSending;
    voiceButton.disabled=!voiceEnabled||isSending||busy;
    input.disabled=isSending||busy;
    send.disabled=isSending||isListening||busy;
  }
  updateRealtimeButton();

  function stopRealtimeConversation(statusKey){
    realtimeAttempt++;
    isRealtimeConnecting=false;
    if(realtimeChannel){
      realtimeChannel.onmessage=null;
      realtimeChannel.close();
      realtimeChannel=null;
    }
    if(realtimePeer){
      realtimePeer.onconnectionstatechange=null;
      realtimePeer.close();
      realtimePeer=null;
    }
    if(realtimeStream){
      realtimeStream.getTracks().forEach(function(track){track.stop()});
      realtimeStream=null;
    }
    realtimeAudio.srcObject=null;
    updateRealtimeButton();
    if(statusKey)status.textContent=window.siteText(statusKey);
  }

  async function startRealtimeConversation(){
    if(!voiceEnabled||isRealtimeConnecting||realtimePeer)return;
    if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia||!window.RTCPeerConnection){
      status.textContent=window.siteText("realtimeError");
      return;
    }

    isRealtimeConnecting=true;
    var attempt=++realtimeAttempt;
    updateRealtimeButton();
    status.textContent=window.siteText("realtimeConnecting");
    try{
      var stream=await navigator.mediaDevices.getUserMedia({audio:true});
      if(attempt!==realtimeAttempt){
        stream.getTracks().forEach(function(track){track.stop()});
        return;
      }
      realtimeStream=stream;

      var tokenResponse=await fetch("/api/realtime-token",{
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify({language:window.siteLanguage||"fr"})
      });
      var tokenResult;
      try{
        tokenResult=await tokenResponse.json();
      }catch(parseError){
        throw new Error(window.siteText("realtimeError"));
      }
      if(!tokenResponse.ok)throw new Error(tokenResult&&tokenResult.error||window.siteText("realtimeError"));
      if(!tokenResult||typeof tokenResult.value!=="string")throw new Error(window.siteText("realtimeError"));
      if(attempt!==realtimeAttempt)return;

      var peer=new RTCPeerConnection();
      realtimePeer=peer;
      stream.getTracks().forEach(function(track){peer.addTrack(track,stream)});
      peer.ontrack=function(event){
        realtimeAudio.srcObject=event.streams[0];
        realtimeAudio.play().catch(function(){
          status.textContent=window.siteText("realtimeError");
        });
      };
      peer.onconnectionstatechange=function(){
        if(peer.connectionState==="connected"){
          status.textContent=window.siteText("realtimeConnected");
        }else if(peer.connectionState==="failed"){
          stopRealtimeConversation("realtimeError");
        }
      };

      var channel=peer.createDataChannel("oai-events");
      realtimeChannel=channel;
      channel.onmessage=function(event){
        var message;
        try{message=JSON.parse(event.data)}catch(parseError){return}
        if(message.type==="conversation.item.input_audio_transcription.completed"&&message.transcript){
          addMessage("user",message.transcript);
        }else if(message.type==="response.output_audio_transcript.done"&&message.transcript){
          addMessage("assistant",message.transcript);
        }else if(message.type==="error"){
          status.textContent=window.siteText("realtimeError");
        }
      };

      var offer=await peer.createOffer();
      await peer.setLocalDescription(offer);
      var answer=await fetch("https://api.openai.com/v1/realtime/calls",{
        method:"POST",
        headers:{
          "Authorization":"Bearer "+tokenResult.value,
          "Content-Type":"application/sdp"
        },
        body:offer.sdp
      });
      if(!answer.ok)throw new Error(window.siteText("realtimeError"));
      await peer.setRemoteDescription({type:"answer",sdp:await answer.text()});
    }catch(error){
      if(attempt!==realtimeAttempt)return;
      stopRealtimeConversation();
      status.textContent=error.message||window.siteText("realtimeError");
    }finally{
      if(attempt===realtimeAttempt){
        isRealtimeConnecting=false;
        updateRealtimeButton();
      }
    }
  }

  if(recognition){
    recognition.continuous=false;
    recognition.interimResults=true;
    recognition.maxAlternatives=1;
    recognition.onstart=function(){
      isListening=true;
      voiceButton.textContent=window.siteText("stopVoice");
      voiceButton.setAttribute("aria-label",window.siteText("stopVoice"));
      updateRealtimeButton();
      status.textContent=window.siteText("voiceListening");
    };
    recognition.onresult=function(event){
      var finalTranscript="";
      var interimTranscript="";
      for(var i=0;i<event.results.length;i++){
        var transcript=event.results[i][0].transcript;
        if(event.results[i].isFinal)finalTranscript+=transcript;
        else interimTranscript+=transcript;
      }
      var transcript=finalTranscript||interimTranscript;
      if(transcript)input.value=voicePrefix+(voicePrefix?" ":"")+transcript.trim();
    };
    recognition.onerror=function(event){
      var errorKey=event.error==="not-allowed"||event.error==="service-not-allowed"
        ?"voiceDenied"
        :event.error==="no-speech"?"voiceNoSpeech"
        :event.error==="network"?"voiceNetwork"
        :"voiceError";
      status.textContent=window.siteText(errorKey);
    };
    recognition.onend=function(){
      isListening=false;
      voiceButton.textContent=window.siteText("voiceInput");
      voiceButton.setAttribute("aria-label",window.siteText("voiceInputAria"));
      updateRealtimeButton();
      if(status.textContent===window.siteText("voiceListening")){
        status.textContent=input.value.trim()?window.siteText("voiceReady"):"";
      }
    };
  }

  function setOpen(open){
    panel.hidden=!open;
    toggle.setAttribute("aria-expanded",String(open));
    if(open)input.focus();
    else toggle.focus();
  }

  function addMessage(role,text){
    var message=document.createElement("p");
    message.className="assistant-message"+(role==="user"?" user":"");
    message.textContent=text;
    messagesElement.appendChild(message);
    messagesElement.scrollTop=messagesElement.scrollHeight;
  }

  toggle.addEventListener("click",function(){setOpen(panel.hidden)});
  close.addEventListener("click",function(){setOpen(false)});
  window.addEventListener("aibd-voice-setting",function(event){
    voiceEnabled=event.detail.enabled;
    voiceButton.disabled=!voiceEnabled||isSending;
    if(!voiceEnabled&&isListening&&recognition)recognition.stop();
    if(!voiceEnabled)stopRealtimeConversation("realtimeDisabled");
    else updateRealtimeButton();
  });
  window.addEventListener("aibd-language-changed",updateRealtimeButton);
  realtimeButton.addEventListener("click",function(){
    if(realtimePeer)stopRealtimeConversation("realtimeStopped");
    else startRealtimeConversation();
  });
  voiceButton.addEventListener("click",function(){
    if(!voiceEnabled)return;
    if(!recognition){
      status.textContent=window.siteText("voiceUnsupported");
      return;
    }
    if(isListening){
      recognition.stop();
      return;
    }
    recognition.lang={fr:"fr-FR",en:"en-US",wo:"wo-SN"}[window.siteLanguage]||"fr-FR";
    voicePrefix=input.value.trim();
    try{
      recognition.start();
    }catch(error){
      status.textContent=window.siteText("voiceError");
    }
  });
  form.addEventListener("submit",async function(event){
    event.preventDefault();
    var text=input.value.trim();
    if(!text||send.disabled)return;
    messages.push({role:"user",content:text});
    messages=messages.slice(-12);
    addMessage("user",text);
    input.value="";
    input.disabled=true;
    send.disabled=true;
    voiceButton.disabled=true;
    isSending=true;
    updateRealtimeButton();
    status.textContent=window.siteText("thinking");
    try{
      var response=await fetch("/api/chat",{
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify({messages:messages,language:window.siteLanguage})
      });
      var result;
      try{
        result=await response.json();
      }catch(parseError){
        throw new Error(response.ok
          ?window.siteText("invalidResponse")
          :window.siteText("unavailable"));
      }
      if(!response.ok)throw new Error((result&&result.error)||window.siteText("serviceUnavailable"));
      if(typeof result.reply!=="string"||!result.reply.trim())throw new Error(window.siteText("invalidResponse"));
      messages.push({role:"assistant",content:result.reply});
      messages=messages.slice(-12);
      addMessage("assistant",result.reply+(result.mode==="automatic"?"\n\n"+window.siteText("automaticReply"):""));
      status.textContent="";
    }catch(error){
      status.textContent=error.message||window.siteText("connectionError");
    }finally{
      input.disabled=false;
      isSending=false;
      updateRealtimeButton();
      input.focus();
    }
  });
})();
