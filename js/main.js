var N="917015367926";function L(t){return"https://wa.me/"+N+"?text="+encodeURIComponent(t)}
document.querySelectorAll("[data-wa]").forEach(function(a){a.href=L(a.getAttribute("data-wa"));a.target="_blank";a.rel="noopener"});
var b=document.querySelector(".bg"),h=document.querySelector(".hd");b&&b.addEventListener("click",function(){var o=h.classList.toggle("open");b.setAttribute("aria-expanded",o)});
var f=document.getElementById("lf");if(f){var q=new URLSearchParams(location.search).get("service");if(q)f.service.value=q;
f.addEventListener("submit",function(e){e.preventDefault();var v=function(n){return f[n].value.trim()};if(!v("name")||!v("goal")){return}
var m="Hi EXPANGINE, I’d like to enquire.\n\nName: "+v("name")+"\nBusiness: "+(v("business")||"-")+"\nWebsite/Instagram: "+(v("link")||"-")+"\nService: "+v("service")+"\nMain goal: "+v("goal")+"\nApprox. budget: "+(v("budget")||"-");
window.open(L(m),"_blank","noopener")})}
var dlg=document.getElementById("wd");
if(dlg){var X=["webp","jpg","jpeg","png"];
function load(slug,i,cb){var k=0,im=new Image();function t(){if(k>=X.length){cb(null);return}im.src="assets/work/"+slug+"/"+i+"."+X[k++]}im.onload=function(){cb(im.src)};im.onerror=t;t()}
var q=function(c){return dlg.querySelector(c)};
document.querySelectorAll(".wk-card").forEach(function(c){var v=c.querySelector(".vis");

function open(){q("h2").textContent=c.dataset.title;q(".mc").textContent=c.dataset.cat;q(".mdt").textContent=c.dataset.desc;q(".ms").textContent="Services delivered: "+c.dataset.svc;
var g=q(".mg"),n=0,d=0,msg=q(".mn");g.innerHTML="";msg.hidden=true;
var T=+c.dataset.n||6;g.className="mg c"+Math.min(T,3);for(var i=1;i<=T;i++)(function(i){var s=document.createElement("div");s.className="gi";g.appendChild(s);
load(c.dataset.slug,i,function(src){d++;if(src){n++;var m=document.createElement("img");m.src=src;m.alt=(c.dataset.alts||"").split("|")[i-1]||c.dataset.title+", image "+i;m.loading="lazy";m.decoding="async";s.appendChild(m)}else{s.remove()}if(d==T&&n==0){msg.hidden=false}})})(i);
dlg.showModal();dlg.scrollTop=0}
c.addEventListener("click",open);c.querySelector(".wkb").addEventListener("click",function(e){e.stopPropagation();open()})});
dlg.addEventListener("click",function(e){if(e.target===dlg)dlg.close()})}
