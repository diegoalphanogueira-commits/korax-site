/* Korax site analytics — consent-based GA4, no tracking for excluded browsers. */
(function () {
  "use strict";
  var ID = "G-321YLR1RPJ";
  var EXCLUDE = "korax_analytics_exclude_v1";
  var CONSENT = "korax_analytics_consent_v1";
  var path = location.pathname.replace(/\/$/, "") || "/";
  var page = path === "/bio" ? "bio" : path === "/creator" ? "creator" : null;
  var disableKey = "ga-disable-" + ID;
  var loaded = false;
  var storageOK = true;
  function read(key) { try { return localStorage.getItem(key); } catch (_) { storageOK = false; return null; } }
  function write(key,value) { try { localStorage.setItem(key,value); return localStorage.getItem(key) === value; } catch (_) { storageOK=false; return false; } }
  function permitted() { return read(EXCLUDE) !== "1" && read(CONSENT) === "yes" && storageOK && navigator.globalPrivacyControl !== true; }
  function setDisabled() { window[disableKey] = !permitted(); }
  if (!page) return;
  setDisabled();
  function cleanLocation() {
    var url = new URL(location.origin + path + "/");
    var query = new URLSearchParams(location.search);
    var source = query.get("utm_source"), medium = query.get("utm_medium"), campaign = query.get("utm_campaign");
    if (["instagram","facebook","google","whatsapp","newsletter"].includes(source)) url.searchParams.set("utm_source",source);
    if (["social","bio","organic","cpc","email","referral","paid_social"].includes(medium)) url.searchParams.set("utm_medium",medium);
    if (["bio","creators","creators_2027","turma_fundadora"].includes(campaign)) url.searchParams.set("utm_campaign",campaign);
    return url.href;
  }
  function cleanReferrer() { try { return new URL(document.referrer).origin + "/"; } catch (_) { return ""; } }
  function start() {
    setDisabled();
    if (!permitted()) return;
    if (loaded) { if (typeof window.gtag === 'function') window.gtag('consent','update',{analytics_storage:'granted'}); return; }
    loaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function(){window.dataLayer.push(arguments);};
    window.gtag("consent","default",{analytics_storage:"granted",ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied"});
    window.gtag("js",new Date());
    window.gtag("config",ID,{send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false,page_location:cleanLocation(),page_referrer:cleanReferrer()});
    window.gtag("event","page_view",{page_location:cleanLocation(),page_referrer:cleanReferrer(),page_title:page==="bio"?"Korax Bio":"Korax Creator"});
    var tag=document.createElement("script");tag.async=true;tag.src="https://www.googletagmanager.com/gtag/js?id="+ID;document.head.appendChild(tag);
  }
  function track(name) {
    setDisabled();
    if (!loaded || !permitted()) return;
    window.gtag("event",name,{page_location:cleanLocation(),page_referrer:cleanReferrer(),page_title:page==="bio"?"Korax Bio":"Korax Creator"});
  }
  function eventFor(el) {
    if (!el) return null;
    if (page==="creator") return el.matches("a.js-interest-link") ? "creator_whatsapp" : null;
    if (el.matches("a.academy-feature")) return "bio_creator";
    if (el.matches("a.portal-card")) {
      var dest=new URL(el.href,location.origin).pathname.replace(/\/$/,"") || "/";
      return ({"/":"bio_empresas","/corretoras-de-seguros":"bio_corretoras","/projetos":"bio_projetos","/blog":"bio_blog"})[dest] || null;
    }
    if (el.matches("a") && /^(wa\.me|api\.whatsapp\.com)$/.test(new URL(el.href,location.origin).hostname)) return "bio_whatsapp";
    if (el.matches(".kc-button")) return "bio_karina";
    return null;
  }
  document.addEventListener("click",function(e){
    if (!e.isTrusted || !e.target || !e.target.closest) return;
    var target=e.target.closest("a[href],button");
    var name;
    try { name=eventFor(target); } catch (_) { return; }
    if (name) track(name);
  },true);
  var box=null;
  function closeBox() { if(box){box.remove();box=null;} }
  function choose(value) {
    if (!write(CONSENT,value)) { closeBox(); return; }
    setDisabled();
    closeBox();
    if(value==="yes" && permitted()) start();
    else if(loaded && typeof window.gtag==="function") window.gtag("consent","update",{analytics_storage:"denied"});
  }
  function preferences() {
    if(box)return;
    box=document.createElement("section");
    box.setAttribute("aria-label","Preferências de cookies");
    box.style.cssText="position:fixed;z-index:9999;bottom:max(12px,env(safe-area-inset-bottom));left:50%;transform:translateX(-50%);width:min(calc(100% - 24px),480px);padding:15px;border:1px solid #d4def0;border-radius:14px;background:#fff;color:#132148;box-shadow:0 8px 36px #07122d26;font:14px/1.4 system-ui,sans-serif";
    var title=document.createElement("strong");title.textContent="Cookies e privacidade";box.appendChild(title);
    var p=document.createElement("p");p.style.cssText="font-size:13px;color:#465772;margin:7px 0 10px";p.textContent=read(EXCLUDE)==="1"?"Este navegador está excluído das métricas de navegação.":"Utilizamos cookies opcionais para entender como você navega, medir acessos e cliques e melhorar sua experiência. Você pode aceitar, recusar ou alterar sua escolha a qualquer momento.";box.appendChild(p);
    var actions=document.createElement("div");actions.style.cssText="display:flex;gap:8px;flex-wrap:wrap";
    [["Recusar","no"],["Aceitar cookies","yes"]].forEach(function(pair){
      var btn=document.createElement("button");btn.type="button";btn.textContent=pair[0];btn.style.cssText="flex:1;padding:10px 8px;border:1px solid #b9cbeb;border-radius:8px;background:#fff;color:#123769;font:600 13px system-ui,sans-serif;cursor:pointer;min-height:42px";btn.addEventListener("click",function(){choose(pair[1]);});actions.appendChild(btn);
    });box.appendChild(actions);
    var link=document.createElement("a");link.href="/politica-de-privacidade/#cookies";link.textContent="Política de privacidade";link.style.cssText="display:inline-block;font-size:12px;margin-top:8px;color:#0755d8;text-decoration:underline";box.appendChild(link);
    document.body.appendChild(box);
  }
  function init() {
    var footer=document.querySelector("footer") || document.body;
    var button=document.createElement("button");button.type="button";button.textContent="Preferências de cookies";button.style.cssText="display:inline-block;border:0;padding:8px;background:transparent;color:inherit;font:inherit;font-size:12px;text-decoration:underline;cursor:pointer";
    button.addEventListener("click",preferences);footer.appendChild(button);
    if (permitted()) start();
    else if(storageOK && read(EXCLUDE)!=="1" && !read(CONSENT) && navigator.globalPrivacyControl!==true) preferences();
  }
  window.addEventListener("storage",function(e){if(e.key===EXCLUDE||e.key===CONSENT||e.key===null){setDisabled();if(!permitted()){closeBox();if(loaded && typeof window.gtag==="function")window.gtag("consent","update",{analytics_storage:"denied"});}else start();}});
  window.addEventListener("pageshow",function(){setDisabled();if(permitted())start();});
  if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",init,{once:true}); else init();
})();
