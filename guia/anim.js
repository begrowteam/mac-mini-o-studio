{
const {P,N,L}=window.DATOS, $=i=>document.getElementById(i);
const quieto=matchMedia("(prefers-reduced-motion:reduce)").matches;
const ic=n=>`<svg class="k" viewBox="0 0 24 24" aria-hidden="true">${ICO[n]||""}</svg>`;
const bal=(n,c,x="")=>`<div class="bal ${x}" style="--c:${c}">${ic(n)}</div>`;
const AZ="#0a84ff",VE="#28b44c",NA="#f28a00",MO="#a550e0",RO="#f0325a",TU="#1fa9c4",GR="#6e6e73",RJ="#e0342a";
const COL=[AZ,NA,MO,VE,RO,TU];

/* ---------- escenas: cada una devuelve el dibujo ---------- */
// flujo: lo que entra, el equipo y lo que sale. cen: mini | studio | laptop | cloud
const flujo=(ent,sal,cen,dorm)=>()=>{
  const lado=(a,k,b)=>`<div class="col ${k}">${a.map((e,i)=>`<div style="--t:${b+i*.14}s">${bal(e[0],COL[(i+(k=="der"?3:0))%6])}${e[1]}</div>`).join("")}</div>`;
  const m=cen=="mini"||cen=="studio"?`<img src="img/${cen}.jpg" alt="">`:bal(cen,"#1d1d1f","xl");
  return `<div class="flu ${dorm?"dorm":""}" data-flu="${dorm?0:1}"><svg aria-hidden="true"></svg>${lado(ent,"izq",.1)}<div class="med">${m}${dorm?'<span class="zz">Zzz</span>':""}</div>${lado(sal,"der",.7)}</div>`};
const noche=()=>()=>`<div class="cie"><div class="ast">${bal("sun",NA)}${bal("moon",MO)}</div><div class="pl"><img src="img/mini.jpg" alt=""><span class="led"></span>Encendida</div></div>`;
// cocineros: la misma fila de platos para dos equipos
const coc=(n,nom)=>()=>[[10,"Tu MacBook",GR],[n,nom,AZ]].map(f=>`<div class="fila"><b><span>${f[1]}</span><span>${f[0]} cocineros</span></b><div class="coci">${Array.from({length:f[0]},(_,i)=>`<div style="--i:${i}">${bal("chef-hat",f[2])}</div>`).join("")}</div><div class="pla"><i style="--c:${f[2]};--s:${(50/f[0]).toFixed(2)}s"></i></div></div>`).join("");
// mesón: programas que caen sobre la memoria hasta que no caben
const APP=[["Sistema",5,"monitor",GR],["Asistentes",1,"bot",VE],["Chats de Claude",3.5,"message-circle",NA],["Navegador",5,"globe",AZ],["Exportar un video",6,"video",RO],["DaVinci",10,"palette",MO],["Blender",10,"package",TU],["IA mediana",20,"brain","#4b5bd6"],["IA grande",45,"sparkles","#1d1d1f"]];
const mes=(gb,nom)=>()=>{let u=0,no=null;const si=[];for(const a of APP){if(u+a[1]>gb){no=a;break}u+=a[1];si.push(a)}
  const t=i=>(.3+i*.45).toFixed(2)+"s";
  return `<div><div class="mt"><span>${nom}</span><span>${gb} GB de mesón</span></div><div class="mes">${si.map((a,i)=>`<div class="blo" style="--w:${a[1]/gb*100}%;--c:${a[3]};--t:${t(i)}">${a[1]/gb>.05?ic(a[2]):""}</div>`).join("")}</div>
  <div class="lla">${si.map((a,i)=>`<span style="--t:${t(i)}"><i style="--c:${a[3]}"></i>${a[0]}</span>`).join("")}</div>
  <div class="fue ${no?"":"bien"}" style="--t:${t(si.length+.6)}">${no?bal(no[2],RJ)+`<span>${no[0]} ya no cabe bien: todo se pone lento.</span>`:bal("check",VE)+"<span>Cabe todo, y sobra mesón.</span>"}</div></div>`};
const horno=(filas)=>()=>filas.map(f=>`<div class="fila"><b><span>${f[0]}</span><span>${f[1]} ${f[1]>1?"hornos":"horno"}</span></b>${Array.from({length:f[1]},()=>`<div class="hor">${bal("flame",f[2])}<div class="cin">${Array.from({length:18},(_,i)=>`<i style="--c:${f[2]};--t:${(.6+i*.42).toFixed(2)}s"></i>`).join("")}</div></div>`).join("")}</div>`).join("");
const desp=()=>()=>`<div><div class="mt"><span>Tu MacBook</span><span>926 GB de despensa</span></div><div class="mes">${[["Documentos",336,"file-text",AZ],["Descargas",234,"archive",NA],["Lo demás",343,"package",GR]].map((a,i)=>`<div class="blo" style="--w:${a[1]/926*100}%;--c:${a[3]};--t:${.3+i*.7}s">${ic(a[2])}</div>`).join("")}</div><div class="lla"><span style="--t:.3s"><i style="--c:${AZ}"></i>Documentos, 336 GB</span><span style="--t:1s"><i style="--c:${NA}"></i>Descargas, 234 GB</span><span style="--t:1.7s"><i style="--c:${GR}"></i>Lo demás</span></div><div class="fue" style="--t:2.6s">${bal("hard-drive",RJ)}<span>Quedan 13 GB. Casi no hay por dónde caminar.</span></div></div>`;
const afuera=()=>flujo([["file-text","Documentos"],["archive","Descargas"],["video","Videos viejos"]],[["hard-drive","Disco externo"]],"laptop");
const gra=(n,c,no)=>()=>`<div class="gra ${no?"no":""}">${bal(n,c,"xl")}</div>`;
const prec=d=>()=>`<div class="pre"><img src="img/${d.s?"studio":"mini"}.jpg" alt="" style="--w:${d.s?"min(66%,400px)":"min(43%,258px)"}"><strong data-pr="${d.p}">${d.p}</strong></div>`;

/* ---------- historias: [titulo, texto, escena] ---------- */
const TODOS=[["bed-double","Bahía 79"],["mail","RETO"],["globe","Marquis"],["music","Roblez"]];
const HAZ=[["reply","Responde"],["bar-chart-3","Reportes"],["table","Facturas"],["scissors","Clips"]];
const H={
mini:[
["Una cajita que nunca se duerme","Se queda en tu oficina, prendida de día y de noche. Pasa el sol, pasa la luna, y ella sigue trabajando.",noche()],
["Todos tus negocios le hablan","Le llegan mensajes, correos y pedidos. Ella los atiende y te devuelve el trabajo hecho.",flujo(TODOS,HAZ,"mini")],
["Hoy, si cierras la MacBook, todo se duerme","Los mensajes siguen llegando, pero nadie los contesta hasta que la vuelvas a abrir.",flujo(TODOS,HAZ,"laptop",1)],
["Con la mini, cierras y te vas","Tu MacBook va en el morral. El trabajo se queda en la mini.",flujo(TODOS,HAZ,"mini")],
["Tiene 12 cocineros","Son dos más que tu MacBook. Mira quién termina primero la misma fila de platos.",coc(12,"Mac mini M6")],
["¿Y dónde se queda corta?","La recomendada tiene 24 GB de mesón. Le caben los asistentes y un video exportándose, pero no la edición pesada.",mes(24,"Mac mini M6")]],
studio:[
["Un estudio de video en una caja","Es más grande porque adentro lleva más cocineros, más mesón y más hornos.",prec(P[4])],
["Tiene 18 cocineros","Casi el doble que tu MacBook. La misma fila de platos se acaba mucho antes.",coc(18,"Mac Studio M5 Max")],
["Exporta con dos hornos","Mientras la mini hornea un video, la Studio hornea dos al mismo tiempo.",horno([["Mac mini",1,GR],["Mac Studio",2,AZ]])],
["Le cabe todo el mesón","Asistentes, navegador, DaVinci y un video exportándose, todo abierto a la vez.",mes(36,"Mac Studio M5 Max")],
["Sirve para producir en serie","Entran tomas y canciones, salen reels, clips y comerciales terminados.",flujo([["camera","Tomas"],["music","Canciones"],["palette","Color"]],[["video","Reels"],["scissors","Clips"],["clapperboard","Comerciales"]],"studio")],
["¿Y dónde se queda corta?","Si solo contesta mensajes, se la pasa descansando. Para eso basta la mini.",gra("moon",GR)]],
chip:[["Los cocineros son los núcleos","Cada uno saca un plato a la vez. Tu MacBook tiene 10 y la mini M6 tiene 12.",coc(12,"Mac mini M6")],["Más cocineros, menos espera","Con 18, la Mac Studio vacía la misma fila mucho antes.",coc(18,"Mac Studio M5 Max")]],
memoria:[["El mesón es la memoria","Cada programa abierto ocupa un pedazo. Mira cómo se llena el más pequeño.",mes(16,"Mac mini, 16 GB")],["Un poco más grande","Con 24 GB ya cabe exportar un video mientras los asistentes trabajan.",mes(24,"Mac mini, 24 GB")],["El de la Studio","Con 36 GB cabe además la edición pesada.",mes(36,"Mac Studio, 36 GB")]],
disco:[["Tu despensa está llena","Este es el disco de tu MacBook hoy, con los tamaños reales.",desp()],["La solución es barata","Saca lo viejo a un disco externo. No tienes que comprar otra computadora para eso.",afuera()]],
motor:[["El horno solo exporta video","La mini tiene uno. Los videos salen en fila, uno detrás de otro.",horno([["Mac mini",1,AZ]])],["La Studio tiene dos","En el mismo tiempo salen el doble de videos de la fila.",horno([["Mac mini",1,GR],["Mac Studio",2,AZ]])]],
limites:[["No vuelve más rápido a Claude","Claude piensa en internet. Tu límite semanal es el mismo con cualquiera de las dos.",gra("cloud",AZ)],["Sin luz, se apaga","Una batería de respaldo la protege en los cortes cortos.",gra("zap",NA,1)],["Sin internet, no atiende","Los mensajes esperan hasta que vuelva la conexión.",gra("wifi",RJ,1)],["No trae pantalla ni teclado","Los necesitas el primer día. Después la manejas desde tu MacBook.",gra("monitor",GR)],["No se pasa sola","Yo hago la mudanza de tus asistentes. Tú pones las contraseñas.",gra("key-round",MO)]],
plan:[["Primero, vacía la despensa","Pasa Descargas y lo viejo de Documentos a un disco externo.",afuera()],["Compra la mini de 24 GB","Aguanta los asistentes y tareas de todos tus negocios. El precio es calculado: confírmalo en la tienda.",prec(P[1])],["Mudamos los asistentes","Primero Bahía 79, luego Marquis y RETO. Cada uno se prueba un día antes de apagarlo en tu MacBook.",flujo([["laptop","Tu MacBook"]],[["bed-double","Bahía 79"],["globe","Marquis"],["mail","RETO"]],"mini")],["Mide el video un mes","Si pierdes más de una hora diaria esperando exportaciones, ahí sí compra la Studio.",gra("timer",NA)]]
};
// un día: el reloj avanza por la lista de la página
const IH=["bot","video","bed-double","sun","bar-chart-3","package","table","mail","moon","hard-drive"],HR=[0,2,7.1,8,9,10.2,15,20,22,23.5];
H.dia=L.map((l,i)=>[l[1]?"Lo podemos crear":"Esto ya lo tienes",l[2],()=>`<div class="rel"><strong>${l[0]}</strong>${bal(IH[i],l[1]?AZ:VE,"xl")}<div class="lin"><i style="--a:${(i?HR[i-1]:0)/24*100}%;--b:${HR[i]/24*100}%"></i></div></div>`]);
// cada precio
P.forEach((d,i)=>{const nh=d.n.includes("Ultra")?4:d.s?2:1;H["p"+i]=[
[d.n,`${d.e}. ${d.r?"Precio de tienda.":"Precio calculado: confírmalo antes de pagar."}`,prec(d)],
["Qué hace",d.h,i==0||i==1?flujo(TODOS,HAZ,"mini"):d.s?horno([["Mac mini",1,GR],[d.n,nh,AZ]]):coc(d.c,d.n)],
["Para cuál negocio",d.a,d.s?flujo([["camera","Tomas"],["music","Canciones"],["palette","Color"]],[["video","Reels"],["scissors","Clips"],["clapperboard","Comerciales"]],"studio"):flujo(TODOS,HAZ,"mini")],
["Cuánto le cabe","Cada programa abierto ocupa un pedazo del mesón. Los tamaños son aproximados.",mes(d.m,d.n)],
["Dónde se queda corta",d.x,gra(i==8||i==7?"wallet":d.s?"moon":"timer",NA)]]});
// cada negocio: lo que entra, lo que sale, y quién lo hace hoy
const F=[
[[["message-circle","Mensajes"],["bed-double","Huéspedes"],["megaphone","Anuncios"]],[["reply","Respuesta"],["list-checks","Lista al día"],["bar-chart-3","Reporte"]],"laptop"],
[[["mail","Facturas"],["package","Inventario"],["camera","Fotos"]],[["table","Tabla lista"],["bell","Aviso"],["images","Historias"]],"laptop"],
[[["camera","Tomas"],["music","Música"],["palette","Color"]],[["video","Reels"],["folder-check","Tu carpeta"],["hard-drive","Respaldo"]],"laptop"],
[[["music","Una canción"]],[["scissors","Clips"],["captions","Letra"],["calendar","Calendario"]],"laptop"],
[[["users","Clientes"],["mic","Pedidos"]],[["bot","Un agente cada uno"],["globe","Páginas"],["wallet","Mensualidad"]],"laptop"],
[[["mic","Audio"],["type","Texto"],["image","Fotos"]],[["globe","Página nueva"],["check","Revisión"],["undo-2","Deshacer"]],"laptop"],
[[["brain","Ejercicios"],["file-text","Guiones"]],[["images","Carruseles"],["video","Videos"]],"laptop"],
[[["wrench","Mantenimiento"],["file-text","Cotizaciones"]],[["bell","Recordatorio"],["hard-drive","Respaldo"]],"cloud"]];
N.forEach((n,i)=>{const no=n[4].startsWith("No hace falta");H["n"+i]=[
[n[0]+" hoy",n[2],flujo(F[i][0],F[i][1],F[i][2])],
["Con la Mac mini",n[3],flujo(F[i][0],F[i][1],"mini")],
["¿Necesita la Studio?",n[4],no?gra("check",VE):horno([["Mac mini",1,GR],["Mac Studio",2,AZ]])]]});

/* ---------- reproductor ---------- */
const D=document.createElement("dialog");D.setAttribute("aria-label","Explicación animada");
D.innerHTML=`<div class="arr"><div class="segs" id="segs"></div><button class="ib" id="cer" aria-label="Cerrar">${ic("x")}</button></div><div class="esc-a" id="esc-a"></div><div class="pie"><div id="tx" aria-live="polite"></div><div class="ctl"><button class="ib" id="atr" aria-label="Atrás">${ic("chevron-left")}</button><button class="ib" id="pau"></button><button id="voz"></button><button id="sig"></button></div></div>`;
document.body.append(D);
let h=[],k=0,par=false,voz=false,reloj=0,fin=0,resta=0,cuenta=0;
const tts=window.speechSynthesis;
const calla=()=>{try{tts&&tts.cancel()}catch(e){}};
const dura=t=>Math.max(6500,2500+t.length*62);
const sigue=ms=>{clearTimeout(reloj);resta=ms;fin=Date.now()+ms;if(!par)reloj=setTimeout(()=>k<h.length-1?ir(k+1):pausa(true),ms)};
const habla=t=>{calla();if(!voz||!tts)return;const u=new SpeechSynthesisUtterance(t),vs=tts.getVoices();u.lang="es-CO";u.voice=vs.find(v=>v.lang=="es-CO")||vs.find(v=>v.lang=="es-MX")||vs.find(v=>v.lang.startsWith("es"))||null;tts.speak(u)};
const botones=()=>{$("pau").innerHTML=ic(par?"play":"pause");$("pau").setAttribute("aria-label",par?"Seguir":"Pausar");$("voz").innerHTML=ic(voz?"volume-2":"volume-x")+(voz?"Con voz":"Activar voz");$("voz").setAttribute("aria-pressed",voz);$("sig").innerHTML=k<h.length-1?"Siguiente"+ic("chevron-right"):"Listo";$("atr").disabled=!k;$("atr").style.opacity=k?1:.35;D.classList.toggle("quieto",par)};
const pausa=v=>{if(v==par)return botones();par=v;if(v){clearTimeout(reloj);resta=Math.max(400,fin-Date.now());calla()}else sigue(resta);botones()};
// une las baldosas con el equipo y hace viajar los puntos
const une=()=>{const f=D.querySelector(".flu");if(!f)return;const s=f.querySelector("svg"),pos=e=>{let x=0,y=0,n=e;while(n&&n!==f){x+=n.offsetLeft;y+=n.offsetTop;n=n.offsetParent}return{l:x,r:x+e.offsetWidth,c:y+e.offsetHeight/2}},m=pos(f.querySelector(".med>*")),cy=m.c,vivo=f.dataset.flu=="1"&&!quieto;let o="";
  [["izq",1],["der",0]].forEach(([c,en])=>f.querySelectorAll("."+c+" .bal").forEach((b,i)=>{const q=pos(b),y=q.c,xa=en?q.r:m.r-6,xb=en?m.l+6:q.l,ya=en?y:cy,yb=en?cy:y,x=(xa+xb)/2,d=`M${xa} ${ya}C${x} ${ya} ${x} ${yb} ${xb} ${yb}`;
    o+=`<path d="${d}"/>`;if(vivo||(en&&!quieto))for(let j=0;j<2;j++)o+=`<circle r="6" fill="${COL[(i+(en?0:3))%6]}" opacity="0"><animateMotion dur="2s" begin="${(en?0:1)+i*.3+j}s" repeatCount="indefinite" path="${d}"/><set attributeName="opacity" to="1" begin="${(en?0:1)+i*.3+j}s"/></circle>`}));
  s.innerHTML=o;try{s.setCurrentTime(0)}catch(e){}};
// el precio sube como un contador
const sube=()=>{cancelAnimationFrame(cuenta);const e=D.querySelector("[data-pr]");if(!e||quieto)return;const t=e.dataset.pr,n=+t.replace(/\D/g,""),a=t.startsWith("≈")?"≈ $":"$",t0=performance.now();const paso=()=>{const q=Math.min(1,(performance.now()-t0)/1300),v=Math.round(n*(1-(1-q)**3)/1000)*1000;e.textContent=q<1?a+String(v).replace(/\B(?=(\d{3})+$)/g,"."):t;if(q<1)cuenta=requestAnimationFrame(paso)};paso()};
const ir=i=>{k=i;const [t,x,e]=h[i],d=dura(x);D.style.setProperty("--d",d+"ms");
  $("segs").innerHTML=h.map((_,j)=>`<i class="${j<i?"ya":j==i?"va":""}"></i>`).join("");
  $("esc-a").innerHTML="<div>"+e()+"</div>";const c=$("esc-a").firstChild;if(c.firstElementChild&&c.firstElementChild.matches(".flu,.cie"))c.style.height="100%",c.style.display="grid",c.style.alignItems="center";
  $("tx").innerHTML=`<h2>${t}</h2><p>${x}</p>`;par=quieto;botones();une();setTimeout(une,900);sube();habla(t+". "+x);sigue(d)};
const abre=q=>{h=H[q];if(!h)return;D.showModal();document.documentElement.style.overflow="hidden";ir(0);$("sig").focus({preventScroll:true})};
D.addEventListener("close",()=>{clearTimeout(reloj);calla();$("esc-a").innerHTML="";document.documentElement.style.overflow=""});
document.addEventListener("click",e=>{const b=e.target.closest("[data-h]");if(b)abre(b.dataset.h)});
$("cer").onclick=()=>D.close();$("atr").onclick=()=>k&&ir(k-1);$("sig").onclick=()=>k<h.length-1?ir(k+1):D.close();$("pau").onclick=()=>pausa(!par);
$("voz").onclick=()=>{voz=!voz;botones();voz?habla(h[k][0]+". "+h[k][1]):calla()};
D.addEventListener("keydown",e=>{if(e.key=="ArrowRight"&&k<h.length-1)ir(k+1);if(e.key=="ArrowLeft"&&k)ir(k-1)});
addEventListener("resize",()=>D.open&&une());
if(!tts)$("voz").hidden=true;
window.HISTORIAS=H;window.verHistoria=(q,i)=>{abre(q);ir(i||0)};
}
