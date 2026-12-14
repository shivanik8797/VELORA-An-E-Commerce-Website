import React,{useEffect,useRef,useState} from 'react';
import {Mic,MicOff} from 'lucide-react';
import {useLanguage} from '../../lib/i18n';
export function VoiceSearch({onResult,label='Voice search',disabled=false}){
 const {t,speechLocale}=useLanguage();const [listening,setListening]=useState(false),[error,setError]=useState('');const current=useRef(null);const callback=useRef(onResult);callback.current=onResult;
 useEffect(()=>{setListening(false);setError('');return()=>{const r=current.current;current.current=null;if(r){r.onresult=r.onerror=r.onend=null;try{r.abort()}catch{}}}},[speechLocale]);
 function start(){
  if(current.current){try{current.current.stop()}catch{}return}
  const Recognition=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(!Recognition){setError('Voice search is unavailable in this browser.');return}
  setError('');let r;
  try{r=new Recognition();r.lang=speechLocale;r.continuous=false;r.interimResults=false;r.maxAlternatives=1;current.current=r;setListening(true);
   r.onresult=e=>{if(current.current!==r)return;const result=e.results?.[e.resultIndex]?.[0]?.transcript?.trim();if(result){current.current=null;setListening(false);try{r.stop()}catch{}callback.current(result)}else setError('Could not recognize speech. Try again or type your search.')};
   r.onerror=e=>{if(current.current!==r)return;current.current=null;setListening(false);if(e.error!=='aborted')setError(['not-allowed','service-not-allowed'].includes(e.error)?'Microphone permission was denied.':'Could not recognize speech. Try again or type your search.')};
   r.onend=()=>{if(current.current===r){current.current=null;setListening(false)}};r.start();
  }catch{current.current=null;setListening(false);setError('Could not recognize speech. Try again or type your search.')}
 }
 return <div className="voice-control"><button type="button" className={'voice-button '+(listening?'listening':'')} title={t(listening?'Stop listening':label)} aria-label={t(listening?'Stop listening':label)} aria-pressed={listening} disabled={disabled} onClick={start}>{listening?<MicOff size={20}/>:<Mic size={20}/>}</button>{(listening||error)&&<span className="voice-status" role="status" aria-live="polite">{t(error||'Listening…')}</span>}</div>
}
