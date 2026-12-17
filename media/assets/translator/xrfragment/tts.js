/* XR URI Fragments spec (https://xrfragment.org)
 *
 * This provides a Simple Webspeech global function which 
 * the webvtt (level0) sidecarfile can use
 */

window.speak = async function(str, opts){            

  if( !str || typeof window.SpeechSynthesisUtterance == 'undefined' ) return
  opts = opts || {
    speaksigns:true,
    override:true,
    speak_rate: 0.88,               
    speak_pitch: 0.01,              
    speak_volume: 2,             
    speak_voice: -1,             
  }
  if( opts.speaksigns ){     
    // improved for strings like 'foo@bar.com' e.g.
    str = str.replace(/\/\//,' ')   
             .replace(/:/,' ')
             .replace(/\//,' slash ')        
             .replace(/([\w])(\.)([\w])/,'$1 dot $3')
             .replace(/@/,' at ')          
             .replace(/#/,' hashtag ')          
             .replace(/&/,' and ')           
             .replace(/=/,' is ')            
  }         
  // strip html 
  str = (new DOMParser().parseFromString(str, 'text/html')).body.textContent

  if( str == window.speak.lastStr ) return // no duplicates
  window.speak.lastStr = str
  let speech = window.speechSynthesis 
  let utterance = new SpeechSynthesisUtterance( str ) 
  opts.speak_voices = speech.getVoices().length
  if( opts.speak_voice != -1 && opts.speak_voice < opts.speak_voices ){
    utterance.voice  = speech.getVoices()[ opts.speak_voice ];
  }else{
    let voices = speech.getVoices() 
    for(let i = 0; i < voices.length; i++ ){
      if( voices[i].lang == navigator.lang ) opts.speak_voice = i;
    } 
  }     
  utterance.rate   = opts.speak_rate
  utterance.pitch  = opts.speak_pitch
  utterance.volume = opts.speak_volume
  if( opts.override ) speech.cancel() 
  speech.speak(utterance)    
}
