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
for(const el of document.querySelectorAll(targets+(route()==='repo'?', '+repoTargets+', '+repoExtra:route()==='actions'?', '+actionTargets:''))){if(el.closest(excluded))continue;const walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);let node;while((node=walker.nextNode())){if(node.parentElement.closest(excluded))continue;const value=node.nodeValue,key=value.trim();if(originals.get(node)?.translated===value)continue;const tr=el.closest('a[href$="/branches"]')&&key==='Branches'?'Dallar':el.closest('a[href$="/tags"]')&&key==='Tags'?'etiket':translate(key);if(tr && tr!==key && (route()!=='actions'||el.matches(targets)||actionLabels.has(key)||['Type','to search'].includes(key)||/^\d+ workflow runs?$|^Auto-refresh:/.test(key))){const translated=value.replace(key,tr);originals.set(node,{original:value,translated});node.nodeValue=translated;}}}}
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
 const tr=key==='Branches'?'Dallar':key==='Tags'?'etiket':translate(key);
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


const pageWords={"Issues":"Sorunlar","Sponsorships":"Sponsorluklar","Discussions":"Tartışmalar","Projects":"Projeler","Pull requests":"Birleştirme istekleri","Issue permissions":"Sorun oluşturma izinleri","Pull request permissions":"Birleştirme isteği izinleri","Creation allowed by: All users":"Oluşturma izni: Tüm kullanıcılar","Set up templates":"Şablonları ayarla","Set up sponsor button":"Sponsor düğmesini ayarla","Set up discussions":"Tartışmaları ayarla","Get organized with issue templates":"Sorun şablonlarıyla düzen sağlayın","Display a \"Sponsor\" button":"Sponsor düğmesini göster","Get started with Discussions":"Tartışmaları kullanmaya başlayın","Pull Requests":"Birleştirme istekleri","Allow merge commits":"Birleştirme kayıtlarına izin ver","Allow squash merging":"Tek kayıtta birleştirmeye izin ver","Allow rebase merging":"Yeniden temellendirerek birleştirmeye izin ver","Default commit message":"Varsayılan değişiklik kaydı mesajı","Default message":"Varsayılan mesaj","Always suggest updating pull request branches":"Her zaman birleştirme isteği dallarını güncellemeyi öner","Allow auto-merge":"Otomatik birleştirmeye izin ver","Automatically delete head branches":"Kaynak dalları otomatik sil","Commits":"Değişiklik kayıtları","Require contributors to sign off on web-based commits":"Web üzerinden yapılan değişikliklerde katkıcı onayı iste","Allow comments on individual commits":"Değişiklik kayıtlarına yorum yapılmasına izin ver","Archives":"Arşivler","Include Git LFS objects in archives":"Git LFS nesnelerini arşivlere dahil et","Auto-close issues with merged linked pull requests":"Bağlı birleştirme istekleri birleştirildiğinde sorunları otomatik kapat","Danger Zone":"Tehlikeli işlemler","Change repository visibility":"Depo görünürlüğünü değiştir","Change visibility":"Görünürlüğü değiştir","This repository is currently private.":"Bu depo şu anda gizli.","Disable branch protection rules":"Dal koruma kurallarını devre dışı bırak","Transfer ownership":"Sahipliği devret","Transfer":"Devret","Archive this repository":"Bu depoyu arşivle","Delete this repository":"Bu depoyu sil","Mark this repository as archived and read-only.":"Bu depoyu arşivlenmiş ve salt okunur olarak işaretle.","Filter by author":"Yazara göre filtrele","Filter authors":"Yazarları filtrele","Filter by labels":"Etiketlere göre filtrele","Filter labels":"Etiketleri filtrele","Filter by projects":"Projelere göre filtrele","Filter projects":"Projeleri filtrele","Filter by milestones":"Kilometre taşlarına göre filtrele","Filter milestones":"Kilometre taşlarını filtrele","Filter by assignee":"Atanan kişiye göre filtrele","Filter assignees":"Atanan kişileri filtrele","No labels":"Etiket yok","No milestone":"Kilometre taşı yok","No assignees":"Atanan kişi yok","Recent":"Son kullanılanlar","Organization":"Kuruluş","No reviews":"İnceleme yok","Review required":"İnceleme gerekli","Approved review":"Onaylanmış inceleme","Changes requested":"Değişiklik istendi","Reviewed by you":"İnceledikleriniz","Not reviewed by you":"İncelemedikleriniz","Awaiting review from you":"İncelemeniz bekleniyor","Awaiting review from you or your team":"Sizin veya ekibinizin incelemesi bekleniyor","Sort by":"Sıralama ölçütü","Created on":"Oluşturulma tarihi","Last updated":"Son güncelleme","Total comments":"Toplam yorum","Best match":"En iyi eşleşme","Order":"Sıra","Oldest":"En eski","Newest":"En yeni","Comfortable display density":"Ferah görünüm","Compact display density":"Sıkışık görünüm","New issue":"Yeni sorun","Assigned to me":"Bana atananlar","Created by me":"Oluşturduklarım","Mentioned":"Bahsedildiklerim","Recent activity":"Son etkinlik","Views":"Görünümler","Milestones":"Kilometre taşları","Labels":"Etiketler","Open":"Açık","Active":"Etkin","Closed":"Kapalı","Author":"Yazar","Assignees":"Atanan kişiler","Types":"Türler","No results matched your search":"Aramanızla eşleşen sonuç bulunamadı","Try a different search query.":"Farklı bir arama sorgusu deneyin.","Learn more about searching and filtering issues and pull requests.":"Sorunları ve birleştirme isteklerini arama ve filtreleme hakkında daha fazla bilgi edinin.","Notifications":"Bildirimler","Inbox":"Gelen kutusu","Saved":"Kaydedilenler","Done":"Tamamlananlar","All":"Tümü","Unread":"Okunmamış","Search notifications":"Bildirimlerde ara","Filters":"Filtreler","Assigned":"Atananlar","Participating":"Katıldıklarım","Team mentioned":"Ekibimden bahsedilenler","Review requested":"İnceleme istendi","Add new filter":"Yeni filtre ekle","Manage notifications":"Bildirimleri yönet","Sort by: Newest to oldest":"Sırala: En yeniden en eskiye","Group by: Date":"Grupla: Tarihe göre","Clear out the clutter.":"Bildirimlerinizi düzenleyin.","Dismiss":"Kapat","Get started":"Başlayın","All caught up!":"Tüm bildirimler güncel!","Take a break, write some code, do what you do best.":"Bir mola verin, kod yazın veya en iyi yaptığınız işi yapın.","Issues integrate lightweight task tracking into your repository. Keep projects on track with issue labels and milestones, and reference them in commit messages.":"Sorunlar deponuzda görev takibi sağlar. Etiketler ve kilometre taşlarıyla projelerinizi takip edin.","Pull requests allow others to suggest changes to your repository.":"Birleştirme istekleri başkalarının deponuza değişiklik önermesini sağlar.","Add all commits from the head branch to the base branch with a merge commit.":"Kaynak daldaki tüm kayıtları bir birleştirme kaydıyla hedef dala ekle.","Combine all commits from the head branch into a single commit in the base branch.":"Kaynak daldaki tüm kayıtları hedef dalda tek bir kayıtta birleştir.","Add all commits from the head branch onto the base branch individually.":"Kaynak daldaki tüm kayıtları hedef dala ayrı ayrı ekle.","Deleted branches will still be able to be restored.":"Silinen dallar geri yüklenebilir.","Why is this option disabled?":"Bu seçenek neden devre dışı?","Once you delete a repository, there is no going back. Please be certain.":"Bir depoyu sildiğinizde geri dönüş yoktur. Emin olun.","Disable branch protection rules enforcement and APIs":"Dal koruma kurallarının uygulanmasını ve API'lerini devre dışı bırak","Transfer this repository to another user or to an organization where you have the ability to create repositories.":"Bu depoyu başka bir kullanıcıya veya depo oluşturma yetkiniz olan bir kuruluşa devredin."};
function scanV109(){
 if(!enabled)return;
 const parts=location.pathname.split('/').filter(Boolean),section=parts[2],notifications=parts[0]==='notifications';
 if(!notifications&&!['settings','pulls','issues'].includes(section))return;
 const settings=section==='settings';
 const scope=settings?'main, .Layout-sidebar, nav':'button,[role="button"],[role="tab"],[role="menu"],[role="dialog"],[role="listbox"],[role="tooltip"],[popover],h1,h2,h3,nav,aside,[class*="ActionList"],[class*="BlankSlate"],[class*="blankslate"],[class*="EmptyState"]';
 for(const root of document.querySelectorAll(scope)){
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let node;
 while((node=walker.nextNode())){
 const el=node.parentElement;if(!el||el.closest(excluded)||el.closest('script,style,svg,[data-testid="issue-title"],[data-testid="pull-request-title"],[class*="IssueTitle"],[class*="issue-title"],[class*="notification-title"]'))continue;
 if(!settings&&el.closest('a')&&!el.closest('nav,aside,[role="menu"],[class*="ActionList"]'))continue;
 const value=node.nodeValue,key=value.trim();
 if(originals.get(node)?.translated===value||!Object.hasOwn(pageWords,key))continue;
 const translated=value.replace(key,pageWords[key]);originals.set(node,{original:value,translated});node.nodeValue=translated;
 }
 }
 for(const el of document.querySelectorAll('[placeholder],[aria-label],[title]')){
 if(el.closest('pre,code,textarea,[contenteditable],.markdown-body'))continue;
 for(const name of ['placeholder','aria-label','title']){
 const value=el.getAttribute(name);if(!value||!Object.hasOwn(pageWords,value))continue;
 const tr=pageWords[value];let entries=attrs.get(el);if(!entries){entries=new Map();attrs.set(el,entries);}entries.set(name,{original:value,translated:tr});el.setAttribute(name,tr);
 }
 }
}


const v110Words={"Moderation":"Moderasyon","Interaction limits":"Etkileşim sınırları","Code review limits":"Kod inceleme sınırları","Runners":"Çalıştırıcılar","Policies":"İlkeler","Policy insights":"İlke analizleri","Social preview":"Sosyal medya önizlemesi","Download template":"Şablonu indir","Edit":"Düzenle","Restrict editing to collaborators only":"Düzenlemeyi yalnızca iş birliği yapanlarla sınırla","Public wikis will still be readable by everyone.":"Herkese açık wiki sayfaları herkes tarafından okunabilir.","All users":"Tüm kullanıcılar","Collaborators only":"Yalnızca iş birliği yapanlar","Creation allowed by:":"Oluşturma izni:","Creation allowed by: All users":"Oluşturma izni: Tüm kullanıcılar","Anyone can create an issue":"Herkes sorun oluşturabilir","Only collaborators can create issues":"Yalnızca iş birliği yapanlar sorun oluşturabilir","Anyone can create a pull request":"Herkes birleştirme isteği oluşturabilir","Only collaborators can create PRs":"Yalnızca iş birliği yapanlar birleştirme isteği oluşturabilir","Pull request title":"Birleştirme isteği başlığı","Pull request title and description":"Birleştirme isteği başlığı ve açıklaması","Pull request title and commit details":"Birleştirme isteği başlığı ve değişiklik kaydı ayrıntıları","Preserve this repository":"Bu depoyu koru","Pushes":"Gönderme işlemleri","This repository is currently public.":"Bu depo şu anda herkese açık.","Filter by issue type":"Sorun türüne göre filtrele","Filter types":"Türleri filtrele","Filter by assignees":"Atanan kişilere göre filtrele","Filter by milestone":"Kilometre taşına göre filtrele","Filter by project":"Projeye göre filtrele","Filter by label":"Etikete göre filtrele","No type":"Tür yok","Issues with no type":"Türü olmayan sorunlar","Task":"Görev","Bug":"Hata","Feature":"Özellik","A specific piece of work":"Belirli bir iş","An unexpected problem or behavior":"Beklenmeyen sorun veya davranış","A request, idea, or new functionality":"İstek, fikir veya yeni işlev","Layout":"Düzen","List":"Liste","Board":"Pano","No pull requests matched your search":"Aramanızla eşleşen birleştirme isteği bulunamadı","Try a different search query.":"Farklı bir arama sorgusu deneyin.","Learn more about searching and filtering pull requests.":"Birleştirme isteklerini arama ve filtreleme hakkında daha fazla bilgi edinin.","Get started with GitHub Actions":"GitHub İş Akışlarını kullanmaya başlayın","Build, test, and deploy your code. Make code reviews, branch management, and issue triaging work the way you want. Select a workflow to get started.":"Kodunuzu derleyin, test edin ve dağıtın. Kod incelemelerini, dal yönetimini ve sorun sınıflandırmasını istediğiniz şekilde düzenleyin. Başlamak için bir iş akışı seçin.","Skip this and":"Bunu atlayın ve","set up a workflow yourself":"kendi iş akışınızı oluşturun","Search workflows":"İş akışlarını ara","Suggested for this repository":"Bu depo için önerilenler","Configure":"Yapılandır","Deployment":"Dağıtım","Security":"Güvenlik","Continuous integration":"Sürekli entegrasyon","Automation":"Otomasyon","Pages":"Sayfalar","View all":"Tümünü görüntüle","Manual workflow":"Elle başlatılan iş akışı","Simple workflow that is manually triggered.":"Elle tetiklenen basit iş akışı.","Test your Deno project":"Deno projenizi test edin","Build a Node.js project with npm.":"Node.js projesini npm ile derleyin.","Build a Go project.":"Go projesini derleyin.","Something isn't working":"Bir şey çalışmıyor","Improvements or additions to documentation":"Belgelere iyileştirme veya ekleme","This issue or pull request already exists":"Bu sorun veya birleştirme isteği zaten mevcut","New feature or request":"Yeni özellik veya istek","Good for newcomers":"Yeni başlayanlar için uygun","Extra attention is needed":"Ek destek gerekiyor","This doesn't seem right":"Bu doğru görünmüyor","Further information is requested":"Ek bilgi isteniyor","Barrier affecting people with disabilities":"Engelli kişileri etkileyen engel"};
function scanV110(){
 if(!enabled)return;
 const section=location.pathname.split('/').filter(Boolean)[2];
 if(!['settings','pulls','issues','actions'].includes(section))return;
 const words={...pageWords,...v110Words};
 const selector=section==='settings'?'main,nav,.Layout-sidebar':section==='actions'&&location.pathname.endsWith('/actions/new')?'main': 'button,[role="button"],[role="tab"],[role="menu"],[role="dialog"],[role="listbox"],[role="option"],[popover],[class*="ActionList"],[class*="BlankSlate"],[class*="EmptyState"]';
 for(const root of document.querySelectorAll(selector)){
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let node;
 while((node=walker.nextNode())){const el=node.parentElement;if(!el||el.closest(excluded)||el.closest('svg,script,style,[data-testid="issue-title"],[data-testid="pull-request-title"]'))continue;
 const value=node.nodeValue,key=value.trim();if(originals.get(node)?.translated===value||!Object.hasOwn(words,key))continue;
 const translated=value.replace(key,words[key]);originals.set(node,{original:value,translated});node.nodeValue=translated;}
 }
 for(const el of document.querySelectorAll('[placeholder],[aria-label],[title]')){if(el.closest('pre,code,textarea,[contenteditable],.markdown-body'))continue;for(const name of ['placeholder','aria-label','title']){const value=el.getAttribute(name);if(!value||!Object.hasOwn(words,value))continue;let entries=attrs.get(el);if(!entries){entries=new Map();attrs.set(el,entries);}entries.set(name,{original:value,translated:words[value]});el.setAttribute(name,words[value]);}}
 const title=document.querySelector('title');const node=title?.firstChild;if(node&&node.nodeType===Node.TEXT_NODE&&originals.get(node)?.translated!==node.nodeValue){const value=node.nodeValue;const translated=value.replace(/^(General|Issues|Pull requests|Create new workflow)(?=\s*(?:[·|–-]|$))/,s=>({'General':'Genel','Issues':'Sorunlar','Pull requests':'Birleştirme istekleri','Create new workflow':'Yeni iş akışı oluştur'})[s]);if(value!==translated){originals.set(node,{original:value,translated});node.nodeValue=translated;}}
}


const v111Words={"No pull requests matched your search":"Aramanızla eşleşen birleştirme isteği bulunamadı","Try a different search query.":"Farklı bir arama sorgusu deneyin.","Learn more about searching and filtering pull requests.":"Birleştirme isteklerini arama ve filtreleme hakkında daha fazla bilgi edinin.","No workflows found":"İş akışı bulunamadı","There are no workflow runs yet.":"Henüz hiçbir iş akışı çalıştırılmadı.","Caches":"Önbellekler","Attestations":"Doğrulama belgeleri","Runners":"Çalıştırıcılar","Lockfile":"Kilit dosyası","Usage metrics":"Kullanım ölçümleri","Performance metrics":"Performans ölçümleri","Auto-refresh":"Otomatik yenileme","Every 10 seconds":"Her 10 saniyede","Every 30 seconds":"Her 30 saniyede","Every minute":"Her dakika","Every 5 minutes":"Her 5 dakikada","Off":"Kapalı","Refresh now":"Şimdi yenile","Filter by Workflow":"İş akışına göre filtrele","Filter by Event":"Olaya göre filtrele","Filter by Status":"Duruma göre filtrele","Filter by Branch":"Dala göre filtrele","Filter by Actor":"İşlemi yapana göre filtrele","Filter items":"Öğeleri filtrele","No items available":"Kullanılabilir öğe yok","Default":"Varsayılan","Action required":"İşlem gerekli","Cancelled":"İptal edildi","Completed":"Tamamlandı","Failure":"Başarısız","In progress":"Devam ediyor","Neutral":"Nötr","Queued":"Sırada","Skipped":"Atlandı","Stale":"Güncelliğini yitirmiş","Success":"Başarılı","Timed out":"Zaman aşımına uğradı","Waiting":"Bekliyor","Search":"Ara"};
function scanV111(){
 if(!enabled)return;
 const section=location.pathname.split('/').filter(Boolean)[2];
 if(!['actions','pulls'].includes(section))return;
 const root=document.body;if(!root)return;
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let node;
 const statusKeys=new Set(['Action required','Cancelled','Completed','Failure','In progress','Neutral','Queued','Skipped','Stale','Success','Timed out','Waiting','Default','Off','Search']);
 while((node=walker.nextNode())){
  const el=node.parentElement;if(!el||el.closest(excluded)||el.closest('svg,script,style,[data-testid="issue-title"],[data-testid="pull-request-title"],[class*="IssueTitle"],[class*="issue-title"]'))continue;
  const value=node.nodeValue,key=value.trim();if(!Object.hasOwn(v111Words,key)||originals.get(node)?.translated===value)continue;
  if(statusKeys.has(key)&&!el.closest('button,[role="button"],[role="menu"],[role="menuitem"],[role="option"],[role="listbox"],[role="dialog"],[role="tooltip"],[role="checkbox"],[popover],tool-tip,[class*="ActionList"],[class*="SelectPanel"],[class*="Tooltip"],label'))continue;
  if(el.closest('a')&&!['Learn more about searching and filtering pull requests.','Caches','Attestations','Runners','Lockfile','Usage metrics','Performance metrics'].includes(key))continue;
  const translated=value.replace(key,v111Words[key]);originals.set(node,{original:value,translated});node.nodeValue=translated;
 }
 for(const el of document.querySelectorAll('[placeholder],[aria-label],[title],[data-tooltip-text]')){
  if(el.closest('pre,code,textarea,[contenteditable],.markdown-body'))continue;
  for(const name of ['placeholder','aria-label','title','data-tooltip-text']){
   const value=el.getAttribute(name);if(!value||!Object.hasOwn(v111Words,value))continue;
   let entries=attrs.get(el);if(!entries){entries=new Map();attrs.set(el,entries);}
   entries.set(name,{original:value,translated:v111Words[value]});el.setAttribute(name,v111Words[value]);
  }
 }
}


const v112Words={"Learn more about template repositories.":"Şablon depolar hakkında daha fazla bilgi edinin.","Upload an image to customize your repository’s social media preview.":"Deponuzun sosyal medya önizlemesini özelleştirmek için bir görsel yükleyin.","Upload an image to customize your repository's social media preview.":"Deponuzun sosyal medya önizlemesini özelleştirmek için bir görsel yükleyin.","Images should be at least 640×320px (1280×640px for best display).":"Görseller en az 640×320 piksel olmalıdır (en iyi görünüm için 1280×640 piksel).","Code review":"Kod inceleme","Cloud":"Bulut","Internet access":"İnternet erişimi","MCP servers":"MCP sunucuları","Dreaming":"Dreaming","Preview":"Önizleme","Agent suggestions for issues":"Sorunlar için ajan önerileri","Agents":"Ajanlar","If restricted, issues will still be readable by everyone who can see this repository.":"Kısıtlansa bile sorunlar bu depoyu görebilen herkes tarafından okunabilir.","If restricted, pull requests will still be readable by everyone who can see this repository.":"Kısıtlansa bile birleştirme istekleri bu depoyu görebilen herkes tarafından okunabilir.","Give contributors issue templates that help you cut through the noise and help them push your project forward.":"Katkıcılara gereksiz ayrıntıları azaltan ve projenizi ilerletmelerine yardımcı olan sorun şablonları sunun.","Sponsorships help your community know how to financially support this repository.":"Sponsorluklar, topluluğunuzun bu depoya nasıl maddi destek sağlayabileceğini gösterir.","Add links to GitHub Sponsors or third-party methods your repository accepts for financial contributions to your project.":"Projenize maddi katkı için GitHub Sponsors veya kabul ettiğiniz üçüncü taraf yöntemlerine bağlantılar ekleyin.","Include this code in the":"Bu kodu şu programa dahil et:","GitHub Archive Program.":"GitHub Arşiv Programı.","GitHub Archive Program":"GitHub Arşiv Programı","Discussions is the space for your community to have conversations, ask questions and post answers without opening issues.":"Tartışmalar, topluluğunuzun sorun açmadan sohbet edebileceği, soru sorabileceği ve yanıt paylaşabileceği alandır.","Engage your community by having discussions right in your repository, where your community already lives":"Topluluğunuzun zaten bulunduğu deponuzda doğrudan tartışmalar yaparak katılımı artırın.","Projects on GitHub are created at the repository owner's level (organization or user) and can be linked to a repository's Projects tab. Projects are suitable for cross-repository development efforts such as feature work, complex product roadmaps or even issue triage.":"GitHub projeleri depo sahibi (kuruluş veya kullanıcı) düzeyinde oluşturulur ve deponun Projeler sekmesine bağlanabilir. Projeler, birden fazla depoyu kapsayan özellik geliştirme, karmaşık ürün yol haritaları ve sorun sınıflandırması için uygundur.","When merging pull requests, you can allow any combination of merge commits, squashing, or rebasing. At least one option must be enabled. If you have linear history requirement enabled on any protected branch, you must enable squashing or rebasing.":"Birleştirme isteklerinde birleştirme kaydı, tek kayıtta birleştirme veya yeniden temellendirme yöntemlerinden istediklerinize izin verebilirsiniz. En az bir seçenek etkin olmalıdır. Korunan bir dalda doğrusal geçmiş zorunluysa tek kayıtta birleştirme veya yeniden temellendirme etkin olmalıdır.","Presented when merging a pull request with merge.":"Birleştirme kaydı yöntemi kullanıldığında gösterilir.","Presented when merging a pull request with squash.":"Tek kayıtta birleştirme yöntemi kullanıldığında gösterilir.","Control how and when users are prompted to update their branches if there are new changes available in the base branch.":"Hedef dalda yeni değişiklikler olduğunda kullanıcılardan dallarını nasıl ve ne zaman güncellemelerinin isteneceğini belirleyin.","Whenever there are new changes available in the base branch, present an “update branch” option in the pull request.":"Hedef dalda yeni değişiklikler olduğunda birleştirme isteğinde “dalı güncelle” seçeneğini göster.","Whenever there are new changes available in the base branch, present an \"update branch\" option in the pull request.":"Hedef dalda yeni değişiklikler olduğunda birleştirme isteğinde “dalı güncelle” seçeneğini göster.","You can allow setting pull requests to merge automatically once all required reviews and status checks have passed.":"Gerekli tüm incelemeler ve durum denetimleri tamamlandığında birleştirme isteklerinin otomatik birleştirilmesine izin verebilirsiniz.","Waits for merge requirements to be met and then merges automatically.":"Birleştirme koşullarının karşılanmasını bekler ve ardından otomatik olarak birleştirir.","Learn more":"Daha fazla bilgi","After pull requests are merged, you can have head branches deleted automatically.":"Birleştirme istekleri birleştirildikten sonra kaynak dalların otomatik silinmesini sağlayabilirsiniz.","Enabling this setting will require contributors to sign off on commits made through GitHub’s web interface. Signing off is a way for contributors to affirm that their commit complies with the repository’s terms, commonly the":"Bu ayar, GitHub web arayüzünden yapılan değişiklik kayıtlarında katkıcı onayını zorunlu kılar. Katkıcılar bu onayla kayıtlarının depo koşullarına, genellikle şu belgeye uygun olduğunu doğrular:","Developer Certificate of Origin (DCO)":"Geliştirici Kaynak Beyanı (DCO)","Learn more about signing off on commits.":"Değişiklik kayıtlarında katkıcı onayı hakkında daha fazla bilgi edinin.","Enabling this setting will allow anyone who can view this repository to add":"Bu ayar, depoyu görüntüleyebilen herkesin şunları eklemesine izin verir:","commit comments":"değişiklik kaydı yorumları","Existing commit comments are not affected by this setting and will remain viewable, editable, and deletable.":"Mevcut yorumlar bu ayardan etkilenmez; görüntülenebilir, düzenlenebilir ve silinebilir.","When creating source code archives, you can choose to include files stored using Git LFS in the archive.":"Kaynak kod arşivleri oluştururken Git LFS ile saklanan dosyaları arşive dahil edebilirsiniz.","Git LFS usage in archives is billed at the same rate as usage with the client.":"Arşivlerdeki Git LFS kullanımı, istemci kullanımıyla aynı tarifeden ücretlendirilir.","Limit how many branches and tags can be updated in a single push":"Tek gönderme işleminde güncellenebilecek dal ve etiket sayısını sınırla","Pushes will be rejected if they attempt to update more than this.":"Bu sınırı aşan gönderme işlemleri reddedilir.","Learn more about this setting":"Bu ayar hakkında daha fazla bilgi edinin","and send us your":"ve bize iletin:","feedback":"geri bildirim","After merging a pull request, linked issues can be closed automatically.":"Birleştirme isteği birleştirildikten sonra bağlı sorunlar otomatik kapatılabilir.","Whenever linked pull requests have merged, auto-close the issue.":"Bağlı birleştirme istekleri birleştirildiğinde sorunu otomatik kapat.","Rename branch":"Dalı yeniden adlandır","View options":"Görünüm seçenekleri","Clear filter":"Filtreyi temizle","Reactions":"Tepkiler","Filter by user":"Kullanıcıya göre filtrele","Collapse sidebar":"Kenar çubuğunu daralt"};
function scanV112(){
 if(!enabled||!document.body)return;
 const section=location.pathname.split('/').filter(Boolean)[2];
 if(!['settings','issues','pulls','actions'].includes(section))return;
 const settings=section==='settings';
 const words={...pageWords,...v110Words,...v111Words,...v112Words};
 const controls='button,[role="button"],[role="tab"],[role="menuitem"],[role="option"],[role="tooltip"],tool-tip,[role="menu"],[role="listbox"],[popover],[class*="ActionList"],[class*="Tooltip"]';
 const skip=excluded+',svg,script,style,[role="log"],[data-testid="issue-title"],[data-testid="pull-request-title"],[class*="IssueTitle"],[class*="issue-title"]';
 const common=new Set(['Open','Active','Closed','New issue','Search','Clear filter','View options','Collapse sidebar','Reactions','Filter by user','Filter milestones']);
 const action=new Set(Object.keys(v111Words));
 const actionStatus=new Set(['Action required','Cancelled','Completed','Failure','In progress','Neutral','Queued','Skipped','Stale','Success','Timed out','Waiting','Default','Off','Search']);
 const empty=new Set(['No pull requests matched your search','Try a different search query.','Learn more about searching and filtering pull requests.','Learn more about searching and filtering issues and pull requests.','No results matched your search']);
 const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let node;
 while((node=walker.nextNode())){
 const el=node.parentElement;if(!el||el.closest(skip))continue;
 const value=node.nodeValue,key=value.trim().replace(/\s+/g,' ');
 if(!Object.hasOwn(words,key)||originals.get(node)?.translated===value)continue;
 const ui=el.closest(controls);
 if(settings){if(!el.closest('main,#repo-content-pjax-container,.Layout-sidebar,nav,tool-tip,[role="tooltip"],[popover]'))continue;}
 else if(section==='actions'){if(!action.has(key)&&!common.has(key))continue;if(actionStatus.has(key)&&!ui&&!el.closest('label'))continue;}
 else if(!empty.has(key)&&!(common.has(key)&&(ui||el.closest('a[href$="/issues/new"],a[href*="/issues/new?"],nav,aside,[class*="Sidebar"]'))))continue;
 const tr=words[key];if(tr===key)continue;
 const translated=value.replace(value.trim(),tr);originals.set(node,{original:value,translated});node.nodeValue=translated;
 }
 for(const el of document.querySelectorAll('[placeholder],[aria-label],[title],[data-tooltip-text]')){
 if(el.closest('pre,code,textarea,[contenteditable],.markdown-body'))continue;
 for(const name of ['placeholder','aria-label','title','data-tooltip-text']){
 const value=el.getAttribute(name);if(!value||!Object.hasOwn(words,value)||words[value]===value)continue;
 let entries=attrs.get(el);if(!entries){entries=new Map();attrs.set(el,entries);}
 entries.set(name,{original:value,translated:words[value]});el.setAttribute(name,words[value]);
 }
 }
}


const v113Words={"Pin":"Sabitle","Languages":"Programlama dilleri","MIT license":"MIT lisansı","Edit file":"Dosyayı düzenle","Switch branches/tags":"Dal/etiket değiştir","Find or create a branch...":"Dal bul veya oluştur...","default":"varsayılan","View all branches":"Tüm dalları görüntüle","Participating and @mentions":"Katılım ve @bahsetmeler","Only receive notifications from this repository when participating or @mentioned.":"Yalnızca katıldığınızda veya sizden bahsedildiğinde bu depodan bildirim alın.","All Activity":"Tüm etkinlikler","Notified of all notifications on this repository.":"Bu depodaki tüm bildirimleri alın.","Ignore":"Yok say","Never be notified.":"Hiçbir bildirim alma.","Custom":"Özel","Select events you want to be notified of in addition to participating and @mentions.":"Katılım ve @bahsetmelere ek olarak bildirim almak istediğiniz olayları seçin.","Lists":"Listeler","Add this repository to one or more lists":"Bu depoyu bir veya daha fazla listeye ekleyin","Filter lists":"Listeleri filtrele","No lists yet":"Henüz liste yok","Create a list to organize your starred repositories.":"Yıldızladığınız depoları düzenlemek için bir liste oluşturun.","Create list":"Liste oluştur","Edit repository details":"Depo ayrıntılarını düzenle","Description":"Açıklama","Website":"Web sitesi","Enter a valid URL":"Geçerli bir URL girin","Topics":"Konular","Add topics":"Konu ekle","Include in the home page":"Ana sayfada göster","Deployments":"Dağıtımlar","Local":"Yerel","Clone":"Klonla","Clone using the web URL.":"Web adresini kullanarak klonlayın.","Open in GitHub Copilot app":"GitHub Copilot uygulamasında aç","Open with GitHub Desktop":"GitHub Desktop ile aç","Your workspaces in the cloud":"Buluttaki çalışma alanlarınız","No codespaces":"Codespaces çalışma alanı yok","You don't have any codespaces with this repository checked out":"Bu deponun açıldığı herhangi bir Codespaces çalışma alanınız yok.","Learn more about codespaces...":"Codespaces hakkında daha fazla bilgi edinin...","Activity":"Etkinlik","All branches":"Tüm dallar","All activity":"Tüm etkinlikler","All users":"Tüm kullanıcılar","All time":"Tüm zamanlar","Showing most recent first":"En yeniler önce gösteriliyor","Switch branches":"Dal değiştir","Find a branch...":"Dal bul...","View activity for all branches":"Tüm dalların etkinliklerini görüntüle","Direct pushes":"Doğrudan göndermeler","Pull request merges":"Birleştirme isteklerinin birleştirilmesi","Merge queue merges":"Birleştirme kuyruğu işlemleri","Force pushes":"Zorla göndermeler","Branch creations":"Dal oluşturma işlemleri","Branch deletions":"Dal silme işlemleri","Find a user...":"Kullanıcı bul...","View activity for all users":"Tüm kullanıcıların etkinliklerini görüntüle","Last 24 hours":"Son 24 saat","Last week":"Son hafta","Last month":"Son ay","Last quarter":"Son 3 ay","Last year":"Son yıl","More activity actions":"Diğer etkinlik işlemleri","Share feedback about this page":"Bu sayfa hakkında geri bildirim gönder","Previous":"Önceki","Next":"Sonraki","Terms":"Kullanım koşulları","Privacy":"Gizlilik","Security":"Güvenlik","Status":"Sistem durumu","Community":"Topluluk","Docs":"Belgeler","Contact":"İletişim","Manage cookies":"Çerezleri yönet","Do not share my personal information":"Kişisel bilgilerimi paylaşmayın"};
function v113Translate(k){
 if(Object.hasOwn(v113Words,k))return v113Words[k];
 let m;
 if(m=k.match(/^Pin (.+) to your profile$/))return m[1]+' deposunu profilinize sabitleyin';
 if(m=k.match(/^You own (.+) and are not a member of any organizations$/))return m[1]+' deposunun sahibisiniz ve herhangi bir kuruluşun üyesi değilsiniz';
 if(m=k.match(/^(\d+) characters? remaining$/))return m[1]+' karakter kaldı';
 if(m=k.match(/^Create codespace on (.+)$/))return m[1]+' dalında çalışma alanı oluştur';
 if(m=k.match(/^Codespace usage for this repository is paid for by (.+?)(\.)?$/))return 'Bu deponun Codespaces kullanım ücreti '+m[1]+' tarafından karşılanmaktadır.';
 if(m=k.match(/^pushed (\d+) commits? to$/))return m[1]+' değişiklik kaydı gönderdi:';
 if(m=k.match(/^(\d+) (seconds?|minutes?|hours?|days?|weeks?|months?|years?) ago$/))return m[1]+' '+({second:'saniye',minute:'dakika',hour:'saat',day:'gün',week:'hafta',month:'ay',year:'yıl'}[m[2].replace(/s$/,'')])+' önce';
}
function scanV113(){
 if(!enabled||!document.body)return;
 const parts=location.pathname.split('/').filter(Boolean);
 const activity=parts.length===3&&parts[2]==='activity';
 const home=parts.length===2||parts[2]==='tree';
 const ui='button,summary,[role="button"],[role="tab"],[role="menu"],[role="menuitem"],[role="option"],[role="dialog"],[role="listbox"],[role="tooltip"],tool-tip,dialog,[popover],details-menu,action-menu,[class*="ActionList"],[class*="SelectMenu"],[class*="Popover"],[class*="Tooltip"],[class*="Overlay"],.Layout-sidebar,.BorderGrid,footer,[role="contentinfo"]';
 const skip=excluded+',svg,script,style,a[href*="/commit/"],a[href*="/blob/"],a[href*="/tree/"],[data-testid="commit-title"],[class*="commitTitle"],[class*="CommitTitle"]';
 const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let node;
 while((node=walker.nextNode())){
  const el=node.parentElement;if(!el||el.closest(skip))continue;
  const value=node.nodeValue,key=value.trim().replace(/\s+/g,' ');if(originals.get(node)?.translated===value)continue;
  const footer=el.closest('footer,[role="contentinfo"]');
  if(!footer&&!home&&!activity)continue;
  if(!footer&&!el.closest(ui)&&!(activity&&(el.closest('h1,h2,relative-time,time,[class*="Pagination"]')||/^pushed \d+ commits? to$/.test(key)||/^\d+ \w+ ago$/.test(key)||key==='Share feedback about this page')))continue;
  if(el.closest('a')&&el.closest('a').getAttribute('href')?.match(/^\/[^/]+\/?$/)&&!footer)continue;
  const tr=v113Translate(key);if(!tr||tr===key)continue;
  const translated=value.replace(value.trim(),tr);originals.set(node,{original:value,translated});node.nodeValue=translated;
 }
 if(!home&&!activity)return;
 for(const el of document.querySelectorAll('[placeholder],[aria-label],[title],[data-tooltip-text]')){
  if(el.closest('pre,code,textarea,[contenteditable],.markdown-body'))continue;
  for(const name of ['placeholder','aria-label','title','data-tooltip-text']){
   const value=el.getAttribute(name);if(!value)continue;
   const tr=v113Translate(value.trim());if(!tr||tr===value)continue;
   let entries=attrs.get(el);if(!entries){entries=new Map();attrs.set(el,entries);}
   entries.set(name,{original:value,translated:tr});el.setAttribute(name,tr);
  }
 }
}

function schedule(){if(!pending){pending=true;requestAnimationFrame(()=>{scanSpecific();scan();scanExtra();scanAttributes();scanRelativeTimes();scanActionMetadata();scanMenus();scanNewPages();scanGlobalSearch();scanV109();scanV110();scanV111();scanV112();scanV113();});}}
function restore(){for(const [node,entry] of originals)if(node.isConnected&&node.nodeValue===entry.translated)node.nodeValue=entry.original;originals.clear();for(const [el,entries] of attrs)for(const [name,e] of entries)if(el.isConnected&&el.getAttribute(name)===e.translated)el.setAttribute(name,e.original);attrs.clear();}
browser.storage.local.get({enabled:true}).then(s=>{enabled=s.enabled;schedule();new MutationObserver(schedule).observe(document.documentElement,{subtree:true,childList:true,characterData:true});});
browser.storage.onChanged.addListener((changes,area)=>{if(area!=='local'||!changes.enabled)return;enabled=changes.enabled.newValue!==false;if(enabled)schedule();else restore();});
})();