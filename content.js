(() => {
const dictionary=globalThis.githubTurkce;
const originals=new Map();
const excluded='pre,code,textarea,input,[contenteditable],.markdown-body,.blob-code,.react-code-text,[role="textbox"],[data-testid="file-name"],.js-navigation-item,.js-checks-log,[data-testid="file-tree"],.react-directory-filename-column,.commit-title,.commit-message,[data-testid="commit-message"],.repository-content .markdown-body';
const targets='#repository-container-header nav a, #repository-container-header [role="tab"], nav[aria-label="Repository"] a, .AppHeader-globalBar button, .AppHeader-localBar a, .AppHeader-localBar [role="tab"], button[data-testid="run-workflow-button"], button[aria-haspopup="menu"], [role="menuitem"]';
const repoTargets = 'button, [role="button"], .Layout-sidebar h2, .Layout-sidebar h3, .Layout-sidebar a[href$="/releases"], .Layout-sidebar a[href$="/activity"], .Layout-sidebar a[href$="/packages"], .Layout-sidebar a[href$="/graphs/contributors"], .Layout-sidebar a[href*="/stargazers"], .Layout-sidebar a[href*="/watchers"], .Layout-sidebar a[href*="/forks"], .Layout-sidebar p, .Layout-sidebar em, .flash, .Label, a[href$="/branches"], a[href$="/tags"], a[href*="/commits/"], a[href$="/releases/new"]';
function translate(key){if(Object.hasOwn(dictionary,key))return dictionary[key];const m=key.match(/^(\d+)\s+(Branches|Tags|Commits|stars|watching|forks)$/);if(m)return m[1]+" "+({Branches:"dal",Tags:"etiket",Commits:"değişiklik kaydı"}[m[2]]||dictionary[m[2]]);const warning=key.match(/^(\d+) warnings?$/);if(warning)return warning[1]+' uyarı';const duration=key.match(/^(?:(\d+)h\s*)?(?:(\d+)m\s*)?(\d+)s$/);if(duration)return [duration[1]&&duration[1]+' sa',duration[2]&&duration[2]+' dk',duration[3]+' sn'].filter(Boolean).join(' ');const triggered=key.match(/^Triggered via push (\d+) hours? ago$/);if(triggered)return triggered[1]+' saat önce gönderme işlemiyle tetiklendi';const date=key.match(/^(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (\d+)(.*)$/);if(date)return date[2]+' '+({Jan:'Ocak',Feb:'Şubat',Mar:'Mart',Apr:'Nisan',May:'Mayıs',Jun:'Haziran',Jul:'Temmuz',Aug:'Ağustos',Sep:'Eylül',Oct:'Ekim',Nov:'Kasım',Dec:'Aralık'}[date[1]])+date[3];const days=key.match(/^(\d+) days? ago$/);if(days)return days[1]+' gün önce';const runs=key.match(/^(\d+) workflow runs?$/);if(runs)return runs[1]+' iş akışı çalıştırması';const refresh=key.match(/^Auto-refresh:\s*(\d+)s$/);if(refresh)return 'Otomatik yenileme: '+refresh[1]+' sn';const today=key.match(/^Today at (.+)$/);if(today)return 'Bugün saat '+today[1];return null;}
const repoExtra='[class*="Label"], [class*="Sidebar"] h2, [class*="Sidebar"] h3, [class*="Sidebar"] p, [class*="Sidebar"] em, [class*="Sidebar"] a[href$="/activity"], [class*="Sidebar"] a[href$="/releases"], [class*="Sidebar"] a[href$="/packages"], [class*="Sidebar"] a[href$="/graphs/contributors"], [class*="Sidebar"] a[href*="/stargazers"], [class*="Sidebar"] a[href*="/watchers"], [class*="Sidebar"] a[href*="/forks"], .BorderGrid h2,.BorderGrid h3,.BorderGrid p,.BorderGrid em,.BorderGrid a[href$="/activity"], .BorderGrid a[href*="/stargazers"], .BorderGrid a[href*="/watchers"], .BorderGrid a[href*="/forks"], a[href$="/settings/branches"], [role="alert"], [class*="Banner"], a[href$="/find/main"], a[href*="/find/"], relative-time, time-ago';
const actionTargets='main h1, main h2, main button, main [role="button"], main [role="menuitem"], main [role="heading"], main [class*="Subhead"], main [class*="PageHeader"], nav a[href$="/actions"], nav h2, nav h3, aside h2, aside h3, aside button, a[href$="/actions/new"], [class*="ActionList"] a[href$="/actions"], [class*="ActionList"] button';
const actionLabels=new Set(['All jobs','Run details','Usage','Workflow file','Lockfile','Total duration','Annotations','Show more','Produced during runtime','Name','Size','Digest','All workflows','Workflows','Showing runs from all workflows','New workflow','Search runs','Workflow','Event','Status','Branch','Actor','Management','Collapse sidebar','Auto-refresh','Run workflow','Re-run jobs','Re-run all jobs','Re-run failed jobs','Cancel workflow','Artifacts','Jobs','Summary','Success','Failure','In progress','Queued','Cancelled']);
const attrs=new Map();
function translateAttribute(el,name){const value=el.getAttribute(name);if(!value)return;const tr=translate(value.trim());if(!tr||tr===value)return;let entries=attrs.get(el);if(!entries){entries=new Map();attrs.set(el,entries);}entries.set(name,{original:value,translated:tr});el.setAttribute(name,tr);}
function route(){const parts=location.pathname.split('/').filter(Boolean);return parts.length===2?'repo':parts[2]==='actions'?'actions':'';}
let enabled=true,pending=false;
function scan(){pending=false;for(const node of originals.keys())if(!node.isConnected)originals.delete(node);if(!enabled)return;
for(const el of document.querySelectorAll(targets+(route()==='repo'?', '+repoTargets+', '+repoExtra:route()==='actions'?', '+actionTargets:''))){if(el.closest(excluded))continue;const walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);let node;while((node=walker.nextNode())){if(node.parentElement.closest(excluded))continue;const value=node.nodeValue,key=value.trim();if(originals.get(node)?.translated===value)continue;const tr=el.closest('a[href$="/branches"]')&&key==='Branches'?'dal':el.closest('a[href$="/tags"]')&&key==='Tags'?'etiket':translate(key);if(tr && tr!==key && (route()!=='actions'||el.matches(targets)||actionLabels.has(key)||['Type','to search'].includes(key)||/^\d+ workflow runs?$|^Auto-refresh:/.test(key))){const translated=value.replace(key,tr);originals.set(node,{original:value,translated});node.nodeValue=translated;}}}}
const safeRepoText=new Set(['No description, website, or topics provided.','No releases published','No packages published','last week','Readme']);
const safeActionText=new Set(['All jobs','Run details','Usage','Workflow file','Lockfile','Total duration','Annotations','Show more','Produced during runtime','Name','Size','Digest','Summary','Status','Success','Failure','Artifacts','workflow runs','workflow run','warning','warnings']);
function scanExtra(){
 if(!enabled||!route())return;
 const root=document.body;
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let node;
 while((node=walker.nextNode())){
 const el=node.parentElement;if(!el||el.closest(excluded)||el.closest('script,style,svg,[class*="annotation-message"],[data-testid="job-log"],[data-testid="log-line"],[role="log"]'))continue;
 const value=node.nodeValue,key=value.trim();if(originals.get(node)?.translated===value)continue;
 const action=route()==='actions';
 const detail=action&&/\/actions\/runs\/\d+\/?$/.test(location.pathname);
 const link=el.closest('a');
 if(link && !(detail&&['Summary','Usage','Workflow file','Lockfile'].includes(key)) && !/\/(usage|workflow|lockfile|activity|releases|packages)(\/|$)/.test(link.pathname||'') && !link.matches('[href*="#summary"],[href$="/actions"]') && !(key==='Summary'&&link.pathname===location.pathname))continue;
 const temporal=el.closest('relative-time,time-ago,time,[class*="Timestamp"]')||(!link&&/^(?:Today at \d|(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d+,|\d+ days? ago|\d+m \d+s$)/.test(key));
 const allowed=action?((safeActionText.has(key)&&(detail||['workflow runs','workflow run'].includes(key)))||/^\d+ (?:workflow runs?|warnings?)$|^Triggered via push \d+ hours? ago$/.test(key)||temporal):(safeRepoText.has(key)||temporal);
 if(!allowed)continue;
 const tr=translate(key);if(!tr||tr===key)continue;const translated=value.replace(key,tr);originals.set(node,{original:value,translated});node.nodeValue=translated;
 }
}
function scanSpecific(){
 if(!enabled)return;
 const action=route()==='actions';
 const selectors=action?'relative-time,time,time-ago,[class*="duration"],[class*="Duration"],[class*="Timestamp"],[class*="timestamp"],[class*="runCount"],[class*="RunCount"]':'relative-time,time,time-ago,a[href$="/branches"],a[href$="/tags"]';
 for(const el of document.querySelectorAll(selectors)){
 if(el.closest(excluded))continue;
 const walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);let node;
 while((node=walker.nextNode())){
 const value=node.nodeValue,key=value.trim();if(originals.get(node)?.translated===value)continue;
 const tr=key==='Branches'?'dal':key==='Tags'?'etiket':translate(key);
 if(!tr||tr===key)continue;
 const translated=value.replace(key,tr);originals.set(node,{original:value,translated});node.nodeValue=translated;
 }
 }
 const title=document.querySelector('title');if(action&&title?.firstChild&&title.textContent==='All workflows'){const node=title.firstChild;originals.set(node,{original:node.nodeValue,translated:'Tüm iş akışları'});node.nodeValue='Tüm iş akışları';}
}
function scanAttributes(){if(!enabled)return;for(const el of attrs.keys())if(!el.isConnected)attrs.delete(el);for(const el of document.querySelectorAll('input[placeholder="Search runs"], input[placeholder="Go to file"], button[aria-label="Go to file"], button[aria-label="Search"], input[placeholder="Type / to search"]')){translateAttribute(el,'placeholder');translateAttribute(el,'aria-label');}}

const observedRoots=new WeakSet();
const shadowObserver=new MutationObserver(schedule);
function scanRelativeTimes(){
 if(!enabled)return;
 for(const host of document.querySelectorAll('relative-time,time-ago')){
  const root=host.shadowRoot;
  if(!root)continue;
  if(!observedRoots.has(root)){observedRoots.add(root);shadowObserver.observe(root,{subtree:true,childList:true,characterData:true});}
  const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
  let node;
  while((node=walker.nextNode())){
   const value=node.nodeValue,key=value.trim();
   if(originals.get(node)?.translated===value)continue;
   let tr=translate(key);
   const rel=key.match(/^(\d+|a|an) (second|minute|hour|day|week|month|year)s? ago$/);
   if(rel)tr=(/^\d+$/.test(rel[1])?rel[1]:'1')+' '+({second:'saniye',minute:'dakika',hour:'saat',day:'gün',week:'hafta',month:'ay',year:'yıl'}[rel[2]])+' önce';
   if(key==='last week')tr='Geçen hafta';
   if(key==='yesterday')tr='Dün';
   if(!tr||tr===key)continue;
   const translated=value.replace(key,tr);
   originals.set(node,{original:value,translated});node.nodeValue=translated;
  }
 }
}


function scanActionMetadata(){
 if(!enabled||route()!=='actions')return;
 const detail=/\/actions\/runs\/\d+\/?$/.test(location.pathname);
 function edit(node,fn){
  if(!node||node.nodeType!==Node.TEXT_NODE||!node.parentElement||node.parentElement.closest(excluded)||originals.get(node)?.translated===node.nodeValue)return;
  const value=node.nodeValue,translated=fn(value);
  if(value!==translated){originals.set(node,{original:value,translated});node.nodeValue=translated;}
 }
 for(const a of document.querySelectorAll('a[href*="/commit/"]')){
  if(!/\/commit\/[0-9a-f]+\/?$/i.test(a.pathname))continue;
  edit(a.previousSibling||a, v=>v.replace(/\bCommit\s*$/, 'Değişiklik kaydı '));
  edit(a.nextSibling||a,v=>v.replace(/^\s*pushed by\s*$/,' Gönderen '));
  if(detail)edit(a.previousSibling||a,v=>v.replace(/\bpushed\s*$/,'gönderdi '));
 }
 for(const el of document.querySelectorAll('.AppHeader-globalBar button,.AppHeader-globalBar [role="button"],#global-search-button')){
  const walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);let node;
  while((node=walker.nextNode()))edit(node,v=>v.replace(/^\s*Type\s*$/,'Aramak için ').replace(/^\s*to search\s*$/,' tuşuna basın').replace(/Type\s*\/\s*to search/,'Aramak için / tuşuna basın'));
 }
}


const menuWords={"Home":"Ana sayfa","Feed":"Akış","All issues":"Tüm sorunlar","All pull requests":"Tüm birleştirme istekleri","All repositories":"Tüm depolar","Projects":"Projeler","Discussions":"Tartışmalar","Explore":"Keşfet","Marketplace":"Uygulama mağazası","MCP registry":"MCP kayıt dizini","Top repositories":"Öne çıkan depolar","Set status":"Durum belirle","Profile":"Profil","Repositories":"Depolar","Stars":"Yıldızlar","Gists":"Kod parçacıkları","Organizations":"Kuruluşlar","Enterprises":"İşletmeler","Sponsors":"Sponsorlar","Settings":"Ayarlar","Copilot settings":"Copilot ayarları","Feature preview":"Özellik önizlemesi","Appearance":"Görünüm","Accessibility":"Erişilebilirlik","Try Enterprise":"Kurumsal sürümü deneyin","New":"Yeni","Free":"Ücretsiz","Sign out":"Oturumu kapat"};
function scanMenus(){
 if(!enabled)return;
 for(const root of document.querySelectorAll('dialog,[role="dialog"],[role="menu"],[popover],.AppHeader-globalBar,.AppHeader-user')){
  if(!/All repositories|Top repositories|Set status|Sign out|Tüm depolar|Öne çıkan depolar|Durum belirle|Oturumu kapat/.test(root.textContent))continue;
  const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let node;
  while((node=walker.nextNode())){
   const el=node.parentElement;if(!el||el.closest(excluded)||el.closest('script,style,svg'))continue;
   const value=node.nodeValue,key=value.trim();if(originals.get(node)?.translated===value||!Object.hasOwn(menuWords,key))continue;
   const translated=value.replace(key,menuWords[key]);originals.set(node,{original:value,translated});node.nodeValue=translated;
  }
 }
}


const settingsWords={"General":"Genel","Access":"Erişim","Collaborators":"İş birliği yapanlar","Code, planning, and automation":"Kod, planlama ve otomasyon","Rulesets":"Kural kümeleri","Branches":"Dallar","dal":"Dallar","Tags":"Etiketler","Actions":"İş akışları","Webhooks":"Web kancaları","Planning":"Planlama","Environments":"Ortamlar","Pages":"Sayfalar","Security and quality":"Güvenlik ve kalite","Advanced Security":"Gelişmiş güvenlik","Deploy keys":"Dağıtım anahtarları","Secrets and variables":"Gizli bilgiler ve değişkenler","Integrations":"Entegrasyonlar","GitHub Apps":"GitHub uygulamaları","Repository name":"Depo adı","Rename":"Yeniden adlandır","Template repository":"Şablon depo","Template repositories let users generate new repositories with the same directory structure and files.":"Şablon depolar, kullanıcıların aynı dizin yapısı ve dosyalarla yeni depolar oluşturmasını sağlar.","Learn more about template repositories.":"Şablon depolar hakkında daha fazla bilgi edinin.","Default branch":"Varsayılan dal","The default branch is considered the “base” branch in your repository, against which all pull requests and code commits are automatically made, unless you specify a different branch.":"Varsayılan dal, başka bir dal belirtmediğiniz sürece birleştirme isteklerinin ve kod değişikliklerinin temel aldığı daldır.","Releases":"Sürümler","Enable release immutability":"Sürüm değişmezliğini etkinleştir","Disallow assets and tags from being modified once a release is published.":"Sürüm yayımlandıktan sonra dosyaların ve etiketlerin değiştirilmesini engelle.","Features":"Özellikler","Wikis":"Wiki sayfaları","Wikis host documentation for your repository.":"Wiki sayfaları deponuzun belgelerini barındırır.","Upgrade or make this repository public to enable Wikis":"Wiki sayfalarını etkinleştirmek için planınızı yükseltin veya deponuzu herkese açık yapın","Upgrade":"Yükselt","Learn more about wikis":"Wiki sayfaları hakkında daha fazla bilgi"};
const pullWords={"Pull requests":"Birleştirme istekleri","All pull requests":"Tüm birleştirme istekleri","New pull request":"Yeni birleştirme isteği","Authored by me":"Oluşturduklarım","Assigned to me":"Bana atananlar","Involves me":"Dahil olduklarım","Review requests":"İnceleme istekleri","Milestones":"Kilometre taşları","Labels":"Etiketler","Stacks":"Yığınlar","Open":"Açık","Closed":"Kapalı","Author":"Yazar","Label":"Etiket","Projects":"Projeler","Reviews":"İncelemeler","Assignee":"Atanan kişi","Newest":"En yeni","Feedback":"Geri bildirim","Collapse sidebar":"Kenar çubuğunu daralt"};
function scanNewPages(){
 if(!enabled)return;
 const section=location.pathname.split('/').filter(Boolean)[2];
 const words=section==='settings'?settingsWords:section==='pulls'?pullWords:null;
 if(!words)return;
 const selectors=section==='settings'?'main h1,main h2,main h3,main h4,main label,main button,main p,main a,main summary,main .note,main .form-group dt,nav a,nav button,nav h2,nav h3,[role="navigation"] a,[role="navigation"] button,.Layout-sidebar a,.Layout-sidebar h2,.Layout-sidebar h3':'main h1,main h2,main button,main [role="button"],main [role="tab"],main a[href$="/pulls"],main a[href*="/pulls?"],main a[href$="/compare"],main a[href*="/compare/"],nav a,nav button,aside a,aside button,[class*="ActionList"] a,[class*="ActionList"] button';
 for(const el of document.querySelectorAll(selectors)){
 if(el.closest(excluded))continue;
 const walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);let node;
 while((node=walker.nextNode())){
 if(!node.parentElement||node.parentElement.closest(excluded)||node.parentElement.closest('svg,script,style,[data-testid="issue-title"]'))continue;
 const value=node.nodeValue,key=value.trim();
 if(originals.get(node)?.translated===value||!Object.hasOwn(words,key))continue;
 const translated=value.replace(key,words[key]);originals.set(node,{original:value,translated});node.nodeValue=translated;
 }
 }
}
function scanGlobalSearch(){
 if(!enabled)return;
 for(const el of document.querySelectorAll('button, [role="button"]')){
 if(!/^\s*Type\s*\/\s*to search\s*$/.test(el.textContent))continue;
 const walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);let node;
 while((node=walker.nextNode())){
 const value=node.nodeValue;
 const translated=value.replace(/\bType\b/,'Aramak için').replace(/\bto search\b/,'tuşuna basın');
 if(value!==translated){originals.set(node,{original:value,translated});node.nodeValue=translated;}
 }
 }
}

function schedule(){if(!pending){pending=true;requestAnimationFrame(()=>{scanSpecific();scan();scanExtra();scanAttributes();scanRelativeTimes();scanActionMetadata();scanMenus();scanNewPages();scanGlobalSearch();});}}
function restore(){for(const [node,entry] of originals)if(node.isConnected&&node.nodeValue===entry.translated)node.nodeValue=entry.original;originals.clear();for(const [el,entries] of attrs)for(const [name,e] of entries)if(el.isConnected&&el.getAttribute(name)===e.translated)el.setAttribute(name,e.original);attrs.clear();}
browser.storage.local.get({enabled:true}).then(s=>{enabled=s.enabled;schedule();new MutationObserver(schedule).observe(document.documentElement,{subtree:true,childList:true,characterData:true});});
browser.storage.onChanged.addListener((changes,area)=>{if(area!=='local'||!changes.enabled)return;enabled=changes.enabled.newValue!==false;if(enabled)schedule();else restore();});
})();