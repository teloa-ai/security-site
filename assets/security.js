/* Portal content is static in both languages. Legacy language queries keep working. */
(()=>{'use strict';const url=new URL(location.href),selected=url.searchParams.get('lang');
if(['en','zh-CN'].includes(selected)){url.pathname=(selected==='zh-CN'?'/zh-CN':'')+(document.body.dataset.securityPage==='report'?'/report/':'/');url.searchParams.delete('lang');location.replace(url.href);return;}
if(window.TeloaSiteChrome)window.TeloaSiteChrome.render(document.documentElement.lang);
})();
