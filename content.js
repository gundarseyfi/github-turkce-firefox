(() => {
const dictionary=globalThis.githubTurkce;
const originals=new Map();
const excluded='pre,code,textarea,input,[contenteditable],.markdown-body,.blob-code,.react-code-text,[role="textbox"],[data-testid="file-name"],.js-navigation-item,.js-checks-log';
const targets='#repository-container-header nav a, #repository-container-header [role="tab"], nav[aria-label="Repository"] a, .AppHeader-globalBar button, .AppHeader-localBar a, .AppHeader-localBar [role="tab"], button[data-testid="run-workflow-button"], button[aria-haspopup="menu"], [role="menuitem"]';
let enabled=true,pending=false;
function scan(){pending=false;for(const node of originals.keys())if(!node.isConnected)originals.delete(node);if(!enabled)return;
for(const el of document.querySelectorAll(targets)){if(el.closest(excluded))continue;const walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);let node;while((node=walker.nextNode())){if(node.parentElement.closest(excluded))continue;const value=node.nodeValue,key=value.trim();if(Object.hasOwn(dictionary,key)){const translated=value.replace(key,dictionary[key]);originals.set(node,{original:value,translated});node.nodeValue=translated;}}}}
function schedule(){if(!pending){pending=true;requestAnimationFrame(scan);}}
function restore(){for(const [node,entry] of originals)if(node.isConnected&&node.nodeValue===entry.translated)node.nodeValue=entry.original;originals.clear();}
browser.storage.local.get({enabled:true}).then(s=>{enabled=s.enabled;schedule();new MutationObserver(schedule).observe(document.documentElement,{subtree:true,childList:true,characterData:true});});
browser.storage.onChanged.addListener((changes,area)=>{if(area!=='local'||!changes.enabled)return;enabled=changes.enabled.newValue!==false;if(enabled)schedule();else restore();});
})();