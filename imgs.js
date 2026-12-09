(function(){
var M=window.LIMA_IMGS=window.LIMA_IMGS||{};
function fix(s){for(var k in M){s=s.split(k).join(M[k]);}return s;}
var rf=window.fetch;
window.fetch=function(u,o){var x=String(u&&u.url||u);
 if(/staff\.json/.test(x)){return rf.apply(this,arguments).then(function(r){return r.text().then(function(t){return new Response(fix(t),{status:r.status,headers:{'Content-Type':'application/json'}});});});}
 return rf.apply(this,arguments);};
function img(){document.querySelectorAll('img,link[rel=icon],source').forEach(function(e){['src','href','srcset'].forEach(function(a){var v=e.getAttribute&&e.getAttribute(a);if(v&&M[v])e.setAttribute(a,M[v]);});});}
new MutationObserver(img).observe(document.documentElement,{childList:true,subtree:true});
document.addEventListener('DOMContentLoaded',img);})();
