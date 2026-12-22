(function(){
"use strict";
var PIXEL_ID="1688271059448703";
var GA4_ID=""; // Hueco GA4: pegar aquí el ID G-XXXXXXX cuando Gabriel lo cree.
var FORM_ENDPOINT="https://formsubmit.co/ajax/formula.cmct@gmail.com";
document.getElementById("year").textContent=new Date().getFullYear();

/* Vídeo: play con sonido al pulsar la portada */
var video=document.getElementById("vsl"),playBtn=document.getElementById("playBtn");
if(video&&playBtn){playBtn.addEventListener("click",function(){
  video.controls=true;video.muted=false;playBtn.style.display="none";
  var p=video.play();if(p&&p.catch)p.catch(function(){});
});}

/* Animaciones suaves al scroll */
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("visible");io.unobserve(e.target);}});},{threshold:.12});
document.querySelectorAll(".reveal").forEach(function(el){io.observe(el);});

/* Consentimiento: el píxel y GA4 solo se cargan tras aceptar */
var banner=document.getElementById("cookieBanner");
function loadTrackers(){
  if(window.__trackersLoaded)return;window.__trackersLoaded=true;
  !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
  fbq('init',PIXEL_ID);fbq('track','PageView');
  if(GA4_ID){var g=document.createElement('script');g.async=true;g.src='https://www.googletagmanager.com/gtag/js?id='+GA4_ID;document.head.appendChild(g);
    window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag('js',new Date());gtag('config',GA4_ID);}
}
var consent=null;try{consent=localStorage.getItem("traction-consent");}catch(e){}
if(consent==="accepted")loadTrackers();
else if(consent!=="rejected"&&banner)banner.hidden=false;
function setConsent(v){try{localStorage.setItem("traction-consent",v);}catch(e){}if(banner)banner.hidden=true;if(v==="accepted")loadTrackers();}
var acc=document.getElementById("cookieAccept"),rej=document.getElementById("cookieReject"),set=document.getElementById("cookieSettings");
if(acc)acc.addEventListener("click",function(){setConsent("accepted");});
if(rej)rej.addEventListener("click",function(){setConsent("rejected");});
if(set)set.addEventListener("click",function(ev){ev.preventDefault();if(banner)banner.hidden=false;});

/* Formulario cualificador */
var form=document.getElementById("leadForm"),msg=document.getElementById("formMsg");
if(form)form.addEventListener("submit",function(ev){
  ev.preventDefault();
  var data={};new FormData(form).forEach(function(v,k){data[k]=v;});
  function fail(t){msg.textContent=t;msg.className="form-msg error";}
  if(data._honey)return; /* antispam */
  if(!data.nombre||!data.empresa||!data.facturacion||!data.cuando)return fail("Completa los campos obligatorios, por favor.");
  if(!/^[+\d][\d\s]{8,}$/.test(data.whatsapp||""))return fail("Revisa tu número de WhatsApp, por favor.");
  if(!data.privacidad)return fail("Acepta la política de privacidad para poder contactarte.");
  var btn=form.querySelector("button[type=submit]");btn.disabled=true;btn.textContent="Enviando…";
  data._subject="Nuevo lead TRACTION: "+data.empresa;data._template="table";delete data.privacidad;delete data._honey;
  fetch(FORM_ENDPOINT,{method:"POST",headers:{"Content-Type":"application/json","Accept":"application/json"},body:JSON.stringify(data)})
  .then(function(r){if(!r.ok)throw new Error(r.status);return r.json();})
  .then(function(){
    form.reset();btn.disabled=false;btn.textContent="Quiero que me contactéis";
    msg.className="form-msg";msg.textContent="Recibido. Revisamos tu caso y te contactamos nosotros. Gracias.";
    if(window.__trackersLoaded&&window.fbq)fbq('track','Lead');
    if(window.gtag)gtag('event','generate_lead');
  })
  .catch(function(){btn.disabled=false;btn.textContent="Quiero que me contactéis";
    fail("No se ha podido enviar. Escríbenos por WhatsApp o a formula.cmct@gmail.com.");});
});
})();
