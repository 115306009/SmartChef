'use strict';
const $ = id => document.getElementById(id);
const KEY = 'smartchef.ingredients.v1';
let foods = [], editing = null;
try { const saved = JSON.parse(localStorage.getItem(KEY) || '[]'); if(Array.isArray(saved)) foods = saved.filter(f=>f && typeof f.name==='string' && typeof f.expiry==='string' && Number.isFinite(f.quantity)); } catch { $('notice').textContent='無法讀取儲存資料。'; }
function daysLeft(date){ const now=new Date(); const today=Date.UTC(now.getFullYear(),now.getMonth(),now.getDate()); return (Date.parse(date+'T00:00:00Z')-today)/86400000; }
function status(f){const d=daysLeft(f.expiry);return d<0?'已到期':d<=3?'即將到期':'期限內';}
function node(tag,text,cls){const e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(cls)e.className=cls;return e;}
function btn(text,fn,cls){const b=node('button',text,cls);b.type='button';b.addEventListener('click',fn);return b;}
function save(next){try{localStorage.setItem(KEY,JSON.stringify(next));foods=next;requestVersion++;render();$('notice').textContent='食材資料已儲存。';return true;}catch{$('notice').textContent='儲存失敗，請檢查瀏覽器儲存設定。';return false;}}
function reset(){editing=null;$('foodForm').reset();$('save').textContent='新增食材';$('cancel').hidden=true;}
function edit(f){editing=f.id;for(const k of ['name','quantity','unit','category','expiry'])$(k).value=f[k];$('save').textContent='儲存修改';$('cancel').hidden=false;$('name').focus();}
function foodCard(f,actions){const a=node('article');const d=daysLeft(f.expiry);a.append(node('span',({'蔬果類':'🥬','蛋奶類':'🥚','肉類':'🍗','主食類':'🍚','其他':'🧺'})[f.category]||'🧺','food-icon'),node('h3',f.name),node('p',`${f.quantity} ${f.unit} · ${f.category}`),node('p',`保存期限：${f.expiry}`),node('span',d<0?'已到期':d===0?'今天到期':`剩餘 ${d} 天`, 'status '+(d<0?'expired':d<=3?'soon':'')));if(actions){const row=node('p',undefined,'actions');row.append(btn('編輯',()=>edit(f)),btn('刪除',()=>{if(confirm(`刪除 ${f.name}？`)&&save(foods.filter(x=>x.id!==f.id))&&editing===f.id)reset();},'delete'));a.append(row);}return a;}
function render(){const sorted=[...foods].sort((a,b)=>a.expiry.localeCompare(b.expiry));$('total').textContent=foods.length;$('soon').textContent=foods.filter(f=>status(f)==='即將到期').length;$('expired').textContent=foods.filter(f=>status(f)==='已到期').length;$('foods').replaceChildren(...sorted.map(f=>foodCard(f,true)));$('alertList').replaceChildren(...sorted.filter(f=>daysLeft(f.expiry)<=3).map(f=>foodCard(f,false)));if(!foods.length)$('foods').append(node('p','冰箱目前沒有食材，請先新增。'));if(!$('alertList').children.length)$('alertList').append(node('p','目前沒有到期提醒。'));$('recipes').replaceChildren();$('recipeNotice').textContent='請依目前食材重新推薦。';}
$('foodForm').addEventListener('submit',e=>{e.preventDefault();const f={id:editing||globalThis.crypto?.randomUUID?.()||String(Date.now())+Math.random(),name:$('name').value.trim(),quantity:Number($('quantity').value),unit:$('unit').value,category:$('category').value,expiry:$('expiry').value};if(!f.name||!Number.isFinite(f.quantity)||f.quantity<=0||!Number.isFinite(daysLeft(f.expiry))){$('notice').textContent='請輸入有效食材資料。';return;}if(save(editing?foods.map(x=>x.id===editing?f:x):[...foods,f]))reset();});$('cancel').addEventListener('click',reset);
// 每道食譜以一人份為示範，材料格式：名稱、數量、單位。
const recipes=[
['番茄炒蛋','中式',15,[['番茄',1,'顆'],['雞蛋',2,'顆'],['食用油',1,'份'],['鹽',1,'份']],['洗淨番茄並切塊。','打散雞蛋，炒至熟透後盛起。','炒軟番茄，加入雞蛋拌炒調味。']],
['洋蔥炒蛋','中式',10,[['洋蔥',1,'顆'],['雞蛋',2,'顆'],['食用油',1,'份'],['鹽',1,'份']],['洋蔥切絲。','炒軟洋蔥後加入打散的蛋液。','充分加熱至蛋液凝固並調味。']],
['牛奶歐姆蛋','西式',10,[['雞蛋',2,'顆'],['牛奶',30,'毫升'],['食用油',1,'份']],['混合雞蛋與牛奶。','以適量油加熱平底鍋。','倒入蛋液，充分加熱至熟透。']],
['洋蔥牛奶湯','西式',20,[['洋蔥',1,'顆'],['牛奶',200,'毫升'],['鹽',1,'份'],['食用油',1,'份']],['洋蔥切碎並炒軟。','加入牛奶，小火加熱並攪拌。','煮至洋蔥熟軟後調味。']],
['日式玉子燒','日式',15,[['雞蛋',2,'顆'],['食用油',1,'份'],['鹽',1,'份']],['打散雞蛋並調味。','分次倒入少量蛋液並捲起。','確認蛋液充分熟透後切片。']],
['番茄洋蔥湯','西式',25,[['番茄',2,'顆'],['洋蔥',1,'顆'],['鹽',1,'份']],['洗淨番茄與洋蔥並切塊。','加入適量飲用水煮至蔬菜熟軟。','調味後盛碗。']],
['番茄蛋花湯','中式',15,[['番茄',1,'顆'],['雞蛋',1,'顆'],['鹽',1,'份']],['番茄洗淨切塊後加飲用水煮熟。','加入打散的蛋液。','煮至蛋液熟透後調味。']],
['馬鈴薯紅蘿蔔湯','西式',30,[['馬鈴薯',1,'顆'],['紅蘿蔔',1,'根'],['洋蔥',1,'顆'],['鹽',1,'份']],['洗淨蔬菜並切小塊。','加飲用水煮至蔬菜熟軟。','調味後盛碗。']],
['玉米炒蛋','中式',15,[['玉米',1,'根'],['雞蛋',2,'顆'],['食用油',1,'份'],['鹽',1,'份']],['將玉米洗淨並取下玉米粒。','將玉米粒煮熟後瀝乾。','加入打散的雞蛋拌炒至熟透並調味。']],
['南瓜牛奶湯','西式',30,[['南瓜',200,'克'],['牛奶',150,'毫升'],['鹽',1,'份']],['南瓜洗淨去籽並切小塊。','加水煮至熟軟，壓成泥。','加入牛奶小火加熱並攪拌，最後調味。']],
['日式洋蔥蛋蓋飯','日式',20,[['洋蔥',1,'顆'],['雞蛋',2,'顆'],['白飯',1,'份'],['鹽',1,'份']],['洋蔥切絲，加少量水煮軟。','加入蛋液並煮至熟透。','調味後盛在熱白飯上。']]

];
// 相同食材與相容單位合併計算；過期或無效資料不計入。
function normalize(name){return name.trim().replace(/\s+/g,'').replace(/^(西紅柿|蕃茄)$/,'番茄').replace(/^蛋$/,'雞蛋');}
function convert(q,from,to){const units={'毫克':['mass',0.001],'克':['mass',1],'公斤':['mass',1000],'毫升':['volume',1],'公升':['volume',1000]};if(from===to)return q;return units[from]&&units[to]&&units[from][0]===units[to][0]?q*units[from][1]/units[to][1]:0;}
function evaluate(r){const valid=foods.filter(f=>daysLeft(f.expiry)>=0&&f.quantity>0);const items=r[3].map(([name,qty,unit])=>{const matches=valid.filter(f=>normalize(f.name)===normalize(name));const have=matches.reduce((sum,f)=>sum+convert(f.quantity,f.unit,unit),0);return {name,qty,unit,have,urgent:matches.some(f=>daysLeft(f.expiry)<=3&&convert(f.quantity,f.unit,unit)>0)};});const count=items.filter(i=>i.have>=i.qty).length;const urgent=items.filter(i=>i.urgent).length;return {r,items,count,urgent,score:count/items.length};}
function material(i){return `${i.name} ${i.qty} ${i.unit}`;}
function missing(i){return `${i.name} 尚缺 ${Number((i.qty-i.have).toFixed(2))} ${i.unit}`;}
function detail(x){const [name,cuisine,time,,steps]=x.r;const body=$('detailBody');body.replaceChildren(node('h2',name),node('p',`${cuisine} · ${time} 分鐘 · 一人份`),node('h3','所需材料'));const ul=node('ul');x.items.forEach(i=>ul.append(node('li',material(i)+(i.have>=i.qty?'（已有）':`（${missing(i)}）`))));body.append(ul,node('h3','料理步驟'));const ol=node('ol');steps.forEach(s=>ol.append(node('li',s)));body.append(ol,node('p','Momo 小提醒：確認食材保存狀況，不使用已到期或疑似變質食材。雞蛋應充分加熱。'));$('detail').showModal();}
let requestVersion=0;
$('recipeForm').addEventListener('submit',async e=>{
 e.preventDefault();const version=++requestVersion;const button=e.currentTarget.querySelector('button');$('recipes').replaceChildren();
 if(!foods.some(f=>daysLeft(f.expiry)>=0&&f.quantity>0)){$('recipeNotice').textContent='請先新增期限內的食材。';return;}
 const cuisine=$('cuisine').value,time=Number($('minutes').value),prioritize=$('prioritize').checked;
 button.disabled=true;$('loading').hidden=false;$('recipeNotice').textContent='正在比對內建食譜…';
 try{await new Promise(resolve=>setTimeout(resolve,350));if(version!==requestVersion)return;
 const result=recipes.filter(r=>(cuisine==='不限'||r[1]===cuisine)&&r[2]<=time).map(evaluate).filter(x=>x.items.some(i=>i.have>0&&!['鹽','食用油'].includes(i.name))).sort((a,b)=>(prioritize?b.urgent-a.urgent:0)||b.score-a.score||a.r[2]-b.r[2]).slice(0,3);
 showResults(result,'內建食譜比對');
 }finally{button.disabled=false;$('loading').hidden=true;}
});
function scoreBar(score){const bar=node('progress');bar.max=100;bar.value=Math.round(score*100);bar.setAttribute('aria-label','食材符合度');return bar;}
function showResults(result,source){$('recipes').replaceChildren();$('recipeNotice').textContent=result.length?`找到 ${result.length} 道料理（${source}）`:'沒有符合條件的食譜。';for(const x of result){const a=node('article');a.append(node('h3',x.r[0]),node('p',`${x.r[1]} · ${x.r[2]} 分鐘`),node('p',`食材符合度 ${Math.round(x.score*100)}%`),scoreBar(x.score),node('p','即將到期食材：'+(x.items.filter(i=>i.urgent).map(i=>i.name).join('、')||'無')),node('p','已有：'+(x.items.filter(i=>i.have>=i.qty).map(material).join('、')||'無足量材料')),node('p','缺少：'+(x.items.filter(i=>i.have<i.qty).map(missing).join('、')||'無')),btn('查看料理步驟',()=>detail(x)));$('recipes').append(a);}}
render();
