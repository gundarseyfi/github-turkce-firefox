(() => {
const dictionary=globalThis.githubTurkce;
const originals=new Map();
const excluded='pre,code,textarea,input,[contenteditable],.markdown-body,.blob-code,.react-code-text,[role="textbox"],[data-testid="file-name"],.js-navigation-item,.js-checks-log,[data-testid="file-tree"],.react-directory-filename-column,.commit-title,.commit-message,[data-testid="commit-message"],.repository-content .markdown-body';
const targets='#repository-container-header nav a, #repository-container-header [role="tab"], nav[aria-label="Repository"] a, .AppHeader-globalBar button, .AppHeader-localBar a, .AppHeader-localBar [role="tab"], button[data-testid="run-workflow-button"], button[aria-haspopup="menu"], [role="menuitem"]';
const repoTargets = 'button, [role="button"], .Layout-sidebar h2, .Layout-sidebar h3, .Layout-sidebar a[href$="/releases"], .Layout-sidebar a[href$="/activity"], .Layout-sidebar a[href$="/packages"], .Layout-sidebar a[href$="/graphs/contributors"], .Layout-sidebar a[href*="/stargazers"], .Layout-sidebar a[href*="/watchers"], .Layout-sidebar a[href*="/forks"], .Layout-sidebar p, .Layout-sidebar em, .flash, .Label, a[href$="/branches"], a[href$="/tags"], a[href*="/commits/"], a[href$="/releases/new"]';
function translate(key){if(Object.hasOwn(dictionary,key))return dictionary[key];const m=key.match(/^(\d+)\s+(Branches|Tags|Commits|stars|watching|forks)$/);if(m)return m[1]+" "+dictionary[m[2]];return null;}
let enabled=true,pending=false;
function scan(){pending=false;for(const node of originals.keys())if(!node.isConnected)originals.delete(node);if(!enabled)return;
for(const el of document.querySelectorAll(targets+(/^[^/]+\/[^/]+\/?$/.test(location.pathname.slice(1)) ? ', '+repoTargets : ''))){if(el.closest(excluded))continue;const walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);let node;while((node=walker.nextNode())){if(node.parentElement.closest(excluded))continue;const value=node.nodeValue,key=value.trim();const tr=translate(key);if(tr){const translated=value.replace(key,tr);originals.set(node,{original:value,translated});node.nodeValue=translated;}}}}
function schedule(){if(!pending){pending=true;requestAnimationFrame(scan);}}
function restore(){for(const [node,entry] of originals)if(node.isConnected&&node.nodeValue===entry.translated)node.nodeValue=entry.original;originals.clear();}
browser.storage.local.get({enabled:true}).then(s=>{enabled=s.enabled;schedule();new MutationObserver(schedule).observe(document.documentElement,{subtree:true,childList:true,characterData:true});});
browser.storage.onChanged.addListener((changes,area)=>{if(area!=='local'||!changes.enabled)return;enabled=changes.enabled.newValue!==false;if(enabled)schedule();else restore();});
})();