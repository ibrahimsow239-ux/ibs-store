// =====================================================================
// RÉGLAGES — c'est ici que tu modifies la boutique
// =====================================================================

// Numéro WhatsApp de vente, indicatif compris, sans + ni espaces.
const WHATSAPP='224662050141';

// Photos : identifiant d'une photo Unsplash (photo-XXXX) ou adresse complète d'une image (https://... ou img/mon-produit.jpg).
const photo=(src,w=600)=>src.startsWith('http')||src.includes('/')?src:`https://images.unsplash.com/photo-${src}?auto=format&fit=crop&q=70&w=${w}`;

// Les univers affichés en grandes cartes sur l'accueil.
const UNIVERS=[
 {name:'Téléphones',tint:'#f6d9ca',img:'1645186158654-cfa982280fb2',alt:'Smartphone tenu en main'},
 {name:'Son',tint:'#cdd4f0',img:'1505740106531-4243f3831c78',alt:'Casque audio sans fil'},
 {name:'Montres',tint:'#f4e3b4',img:'1660844817855-3ecc7ef21f12',alt:'Montre connectée'},
 {name:'Enceintes',tint:'#e3d9f1',img:'1507878566509-a0dbe19677a5',alt:'Enceinte portable'},
 {name:'Énergie',tint:'#d3e6dc',img:'1706275400998-7fc21c8cd8ed',alt:'Batterie externe'},
 {name:'Accessoires',tint:'#f3d9de',img:'1725304382197-663ae3864750',alt:'Chargeur de téléphone'}
];

// LES APPAREILS — exemples à remplacer par tes vrais produits.
// price:null  → « Prix sur demande » (le client demande sur WhatsApp)
// old         → ancien prix barré (promo), facultatif
// badge       → petite étiquette : 'Nouveau', 'Promo', 'Populaire'…
// fav:true    → apparaît dans « Nos coups de cœur »
// with        → numéros des produits proposés dans « Souvent achetés ensemble »
// uses / tier → pour le questionnaire « Trouver mon téléphone »
//   uses : 'photo', 'jeux', 'batterie', 'simple'   tier : 'eco', 'mid', 'top'
const products=[
 {id:101,cat:'Téléphones',name:'Smartphone Photo Pro',line:'Triple appareil photo · Grand écran',price:null,img:'1738830251513-a7bfef4b53c6',badge:'Nouveau',fav:true,
  specs:['Triple appareil photo pour des photos nettes','Grand écran lumineux','Double SIM','Charge rapide'],colors:['Noir','Argent'],with:[113,112,105],uses:['photo','jeux'],tier:'top'},
 {id:102,cat:'Téléphones',name:'Smartphone Écran XL',line:'Grand écran · Batterie longue durée',price:null,img:'1612442443556-09b5b309e637',fav:true,
  specs:['Écran XL pour les vidéos et les jeux','Batterie qui tient la journée','Double SIM','Bonne mémoire de stockage'],colors:['Noir','Bleu'],with:[113,111,104],uses:['jeux','batterie'],tier:'mid'},
 {id:103,cat:'Téléphones',name:'Smartphone Couleur',line:'Design fin · Bon appareil photo',price:null,img:'1746123726090-c8e262cb3341',badge:'Populaire',
  specs:['Design fin et léger','Appareil photo de qualité','Double SIM','Reconnaissance faciale'],colors:['Violet','Noir'],with:[104,113,112],uses:['photo','simple'],tier:'mid'},
 {id:114,cat:'Téléphones',name:'Smartphone Essentiel',line:'Simple · Fiable · Économique',price:null,img:'1598965402089-897ce52e8355',
  specs:['Idéal pour appels, WhatsApp et réseaux sociaux','Batterie endurante','Double SIM','Prise en main facile'],colors:['Noir'],with:[112,113,111],uses:['simple','batterie'],tier:'eco'},
 {id:104,cat:'Son',name:'Écouteurs sans fil',line:'Bluetooth · Boîtier de charge',price:null,img:'1632200004922-bc18602c79fc',badge:'Populaire',fav:true,
  specs:['Connexion Bluetooth instantanée','Boîtier de charge de poche','Micro pour les appels','Son clair et basses profondes'],colors:['Noir','Blanc'],with:[101,107,111]},
 {id:105,cat:'Son',name:'Écouteurs Sport',line:'Maintien sûr · Autonomie longue',price:null,img:'1606220945770-b5b6c2c55bf1',
  specs:['Maintien sûr pendant le sport','Résistants à la transpiration','Longue autonomie','Commandes tactiles'],colors:['Noir'],with:[108,111]},
 {id:106,cat:'Son',name:'Casque sans fil',line:'Confort · Réduction de bruit',price:null,img:'1583394838336-acd977736f90',fav:true,
  specs:['Coussinets confortables','Réduction du bruit ambiant','Pliable pour le transport','Longue autonomie'],colors:['Noir','Argent'],with:[101,111]},
 {id:107,cat:'Montres',name:'Montre connectée',line:'Notifications · Santé · Sport',price:null,img:'1624096104992-9b4fa3a279dd',badge:'Nouveau',fav:true,
  specs:['Notifications d’appels et de messages','Suivi des pas, du sommeil et du cœur','Plusieurs modes sport','Bracelet interchangeable'],colors:['Noir','Rose'],with:[104,111]},
 {id:108,cat:'Montres',name:'Montre Sport',line:'Robuste · Grande autonomie',price:null,img:'1551816230-ef5deaed4a26',
  specs:['Boîtier robuste','Plusieurs jours d’autonomie','Suivi d’activité','Résistante aux éclaboussures'],colors:['Noir'],with:[105,111]},
 {id:109,cat:'Enceintes',name:'Enceinte lumineuse',line:'Bluetooth · Lumières LED',price:null,img:'1589003077984-894e133dabab',fav:true,
  specs:['Son puissant','Lumières LED d’ambiance','Connexion Bluetooth','Batterie rechargeable'],colors:['Noir'],with:[110,111]},
 {id:110,cat:'Enceintes',name:'Enceinte compacte',line:'Petite · Facile à emporter',price:null,img:'1582978571763-2d039e56f0c3',
  specs:['Format de poche','Son clair','Connexion Bluetooth','Batterie rechargeable'],colors:['Blanc','Gris'],with:[104,109]},
 {id:111,cat:'Énergie',name:'Batterie externe',line:'Recharge plusieurs fois',price:null,img:'1706275399494-fb26bbc5da63',fav:true,
  specs:['Recharge le téléphone plusieurs fois','Deux ports USB','Témoin de charge','Format compact'],colors:['Argent'],with:[112,113]},
 {id:115,cat:'Énergie',name:'Batterie 3 câbles',line:'Câbles intégrés · Pour tous les téléphones',price:null,img:'1760708825913-65a50b3dc39b',
  specs:['Trois câbles intégrés','Compatible avec la plupart des téléphones','Format plat','Témoin de charge'],colors:['Blanc'],with:[111,112]},
 {id:112,cat:'Accessoires',name:'Chargeur rapide',line:'Charge rapide · Prise murale',price:null,img:'1586254116951-5263e2cdb44c',
  specs:['Charge rapide','Protection contre la surchauffe','Format compact','Compatible avec la plupart des téléphones'],colors:['Blanc'],with:[113,111]},
 {id:113,cat:'Accessoires',name:'Câble de charge',line:'Solide · Charge et transfert',price:null,img:'1603539444875-76e7684265f6',
  specs:['Câble renforcé','Charge et transfert de données','Plusieurs longueurs','Plusieurs connecteurs'],colors:['Blanc'],with:[112,111]},

 // ----- Digital (accessible par « Et aussi, le digital ») -----
 {id:206,cat:'Digital',name:'Formation MikroTik',line:'250 vidéos · Réseau',price:70000,img:'https://images.chariowcdn.com/cdn-cgi/image/format=auto,quality=medium-high,width=500/https://assets.chariowcdn.com/assets/store_5tch3ruhqpj4/KUpnvxQMbn2lpzEfMlUxDfTuUjqKRyhWj7t2YbXg.jpg',buy:'prd_zhgrcq1n'},
 {id:207,cat:'Digital',name:'Monétiser son compte TikTok',line:'Formation · Réseaux sociaux',price:50000,img:'https://images.chariowcdn.com/cdn-cgi/image/format=auto,quality=medium-high,width=500/https://assets.chariowcdn.com/assets/store_5tch3ruhqpj4/c9Ey5MywupdsyKoEbUjkADWRpOZ7N6WL3YXIC7Xa.jpg',buy:'prd_6teo4qyl'},
 {id:209,cat:'Digital',name:'Guide complet Claude IA',line:'Ebook · Intelligence artificielle',price:50000,img:'https://images.chariowcdn.com/cdn-cgi/image/format=auto,quality=medium-high,width=500/https://assets.chariowcdn.com/assets/store_5tch3ruhqpj4/dqRC8XI58X2EgNgfpfhoGMLGSGg4eQFzdBdMxKbN.jpg',buy:'prd_2zfisvba'},
 {id:1,cat:'Digital',name:'Netflix Premium',line:'1 mois · 4 écrans',price:35000,logo:'NETFLIX',color:'#c90812'},
 {id:2,cat:'Digital',name:'Spotify Premium',line:'1 mois · Compte individuel',price:18000,logo:'Spotify',color:'#117a37'},
 {id:3,cat:'Digital',name:'Canva Pro',line:'1 mois · Accès Pro',price:22000,logo:'Canva',color:'#6b4ce6'},
 {id:4,cat:'Digital',name:'Carte cadeau Google Play',line:'Valeur : 50 000 GNF',price:53000,logo:'Google Play',color:'#1270c2'},
 {id:5,cat:'Digital',name:'Microsoft 365 Personnel',line:'1 an · 1 utilisateur',price:85000,logo:'Microsoft 365',color:'#1769e0'},
 {id:6,cat:'Digital',name:'Carte cadeau Steam',line:'Valeur : 10 €',price:115000,logo:'STEAM',color:'#12354c'},
 {id:7,cat:'Digital',name:'YouTube Premium',line:'1 mois · Sans publicité',price:23000,logo:'YouTube',color:'#b3261e'},
 {id:8,cat:'Digital',name:'Carte cadeau Apple',line:'Valeur : 25 €',price:315000,logo:'Apple',color:'#40434a'}
];
const CHARIOW='https://unnykcas.mychariow.shop/';

// Les packs : numéros des produits qui les composent. price:null → prix demandé sur WhatsApp.
const PACKS=[
 {name:'Pack Essentiel',text:'Un nouveau téléphone prêt à l’emploi.',items:[114,112,113],price:null,tint:'#f6d9ca'},
 {name:'Pack Musique',text:'Le son partout, à la maison comme dehors.',items:[104,109],price:null,tint:'#cdd4f0'},
 {name:'Pack Sport',text:'Pour bouger connecté, sans tomber en panne.',items:[108,105,111],price:null,tint:'#d3e6dc'}
];

// Bandeau des marques : à adapter aux marques que tu vends vraiment.
const BRANDS=['Samsung','Tecno','Infinix','Xiaomi','itel','Oraimo','JBL','Apple'];

// Avis clients : la section reste cachée tant que la liste est vide.
// Exemple : {nom:'Mariama', lieu:'Kaloum', texte:'Téléphone reçu le jour même, très bon conseil.'}
const AVIS=[];

// =====================================================================

const $=s=>document.querySelector(s);
const money=n=>n.toLocaleString('fr-FR')+' GNF';
const plain=s=>s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');
const byId=id=>products.find(p=>p.id===+id);
const electro=products.filter(p=>p.cat!=='Digital');
const filters=['Tout',...UNIVERS.map(u=>u.name),'Digital'];
let active='Tout',query='';

// ----- Cartes -----
const visual=(p,w=600,lazy=true)=>p.img?`<img src="${photo(p.img,w)}" alt=""${lazy?' loading="lazy"':''}>`:`<div class="gift" style="--brand:${p.color}"><i></i><span>${p.logo}</span><small>Digital</small></div>`;
const priceTag=p=>p.price===null?'<p class="ask">Prix sur demande</p>':`<p class="price">${money(p.price)}${p.old?` <s>${money(p.old)}</s>`:''}</p>`;
const card=p=>`<article class="product">
 <div class="product-visual">${visual(p)}${p.badge?`<span class="badge">${p.badge}</span>`:''}</div>
 <h3><button data-open="${p.id}">${p.name}</button></h3><p class="type">${p.line}</p>${priceTag(p)}</article>`;

function renderTiles(){
  $('#tiles').innerHTML=UNIVERS.map(u=>`<a class="tile" style="--tint:${u.tint}" href="#catalogue" data-go="${u.name}"><strong>${u.name}</strong><img class="pic" src="${photo(u.img,500)}" srcset="${photo(u.img,500)} 500w, ${photo(u.img,900)} 900w" sizes="(min-width:960px) 30vw, 66vw" alt="${u.alt}" loading="lazy"><span>Découvrir <svg class="go" aria-hidden="true"><use href="#i-arrow"/></svg></span></a>`).join('');
}
function renderProducts(){
  $('#filters').innerHTML=filters.map(f=>`<button data-go="${f}" aria-pressed="${f===active}">${f}</button>`).join('');
  const pool=query?products:active==='Tout'?electro:products.filter(p=>p.cat===active);
  const found=pool.filter(p=>plain(p.name+' '+p.line+' '+p.cat).includes(plain(query)));
  $('#products').innerHTML=found.length?`<div class="grid">${found.map(card).join('')}</div>`:'<p class="none">Aucun produit trouvé. <button data-go="Tout">Voir toute la boutique</button></p>';
}
function go(filter){active=filter;query='';$('#search').value='';renderProducts()}

function renderPacks(){
  $('#packs').innerHTML=PACKS.map((k,i)=>{const items=k.items.map(byId).filter(Boolean);return `<article class="pack" style="--tint:${k.tint}">
   <div class="pack-pics">${items.map(p=>`<img src="${photo(p.img,300)}" alt="" loading="lazy">`).join('')}</div>
   <h3>${k.name}</h3><p>${k.text}</p>
   <ul>${items.map(p=>`<li><svg aria-hidden="true"><use href="#i-check"/></svg>${p.name}</li>`).join('')}</ul>
   <div class="pack-foot">${k.price===null?'<span class="ask">Prix du pack sur demande</span>':`<strong>${money(k.price)}</strong>`}<button class="button primary small" data-pack="${i}">Je veux ce pack</button></div></article>`}).join('');
}
function renderBrands(){const b=BRANDS.map(x=>`<span>${x}</span>`).join('');$('#brands').innerHTML=`<p>${b}</p><p aria-hidden="true">${b}</p>`}
function renderAvis(){
  if(!AVIS.length)return;
  $('#avisZone').hidden=false;
  $('#avis').innerHTML=AVIS.map(a=>`<figure><blockquote>« ${a.texte} »</blockquote><figcaption><b>${a.nom}</b>${a.lieu?` · ${a.lieu}`:''}</figcaption></figure>`).join('');
}

// ----- Fiche produit -----
let ficheColor='';
function renderFiche(p){
  ficheColor=p.colors?.[0]||'';
  $('#ficheCat').textContent=p.cat;
  const pairs=(p.with||[]).map(byId).filter(Boolean);
  $('#ficheBody').innerHTML=`
   <div class="fiche-visual">${visual(p,900,false)}${p.badge?`<span class="badge">${p.badge}</span>`:''}</div>
   <h2 id="ficheNom">${p.name}</h2><p class="type">${p.line}</p>
   ${p.cat!=='Digital'?'<ul class="chips"><li>Neuf</li><li>Conseil avant l’achat</li><li>Commande WhatsApp</li></ul>':''}
   <div class="fiche-price">${priceTag(p)}</div>
   ${p.colors?.length?`<div class="colors"><p>Couleur : <b id="ficheColorName">${ficheColor}</b></p><div role="group" aria-label="Couleur">${p.colors.map((c,i)=>`<button data-color="${c}" aria-pressed="${i===0}">${c}</button>`).join('')}</div></div>`:''}
   ${p.specs?`<ul class="specs">${p.specs.map(s=>`<li><svg aria-hidden="true"><use href="#i-check"/></svg>${s}</li>`).join('')}</ul>`:''}
   <div class="fiche-actions">${p.buy?`<a class="button primary" href="${CHARIOW+p.buy}" target="_blank" rel="noopener">Acheter <svg><use href="#i-arrow"/></svg></a>`:`<button class="button primary" data-order="${p.id}"><svg><use href="#i-chat"/></svg>Commander sur WhatsApp</button><button class="button ghost" data-add="${p.id}"><svg><use href="#i-bag"/></svg>Ajouter au panier</button>`}</div>
   ${pairs.length?`<h3 class="pairs-title">Souvent achetés ensemble</h3><div class="pairs">${pairs.map(q=>`<button class="pair" data-open="${q.id}"><img src="${photo(q.img,200)}" alt=""><span><b>${q.name}</b><small>${q.price===null?'Prix sur demande':money(q.price)}</small></span></button>`).join('')}</div>`:''}`;
}
function openFiche(id,button){
  const p=byId(id);if(!p)return;
  renderFiche(p);
  const fiche=$('#fiche');
  if(fiche.classList.contains('open')){fiche.scrollTop=0;fiche.querySelector('[data-close]').focus();return}
  openPanel(fiche,button);
}

// ----- Panier (gardé sur l'appareil du client) -----
let cart={};
try{cart=JSON.parse(localStorage.getItem('ibs-cart2'))||{}}catch{}
const lines=()=>Object.entries(cart).map(([key,qty])=>{const [id,color]=key.split('|');const p=byId(id);return p&&qty>0?{...p,key,color,qty}:null}).filter(Boolean);
const total=()=>lines().reduce((s,p)=>s+(p.price||0)*p.qty,0);
function change(key,step){
  cart[key]=(cart[key]||0)+step;if(cart[key]<1)delete cart[key];
  try{localStorage.setItem('ibs-cart2',JSON.stringify(cart))}catch{}
  renderCart();
}
function renderCart(){
  const items=lines(),unknown=items.some(p=>p.price===null);
  const count=items.reduce((n,p)=>n+p.qty,0);$('#cartCount').textContent=count;$('#cartCount').hidden=!count;
  $('#cartEmpty').hidden=items.length>0;$('#cartFooter').hidden=!items.length;
  $('#cartItems').innerHTML=items.map(p=>`<div class="cart-item">${p.img?`<img src="${photo(p.img,160)}" alt="">`:`<div class="cart-dot" style="--color:${p.color}"></div>`}<div><b>${p.name}</b><span>${p.color&&p.cat!=='Digital'?p.color+' · ':''}${p.price===null?'Prix à confirmer':money(p.price*p.qty)}</span></div><div class="qty"><button data-step="-1" data-key="${p.key}" aria-label="Retirer un ${p.name}">−</button><b>${p.qty}</b><button data-step="1" data-key="${p.key}" aria-label="Ajouter un ${p.name}">+</button></div></div>`).join('');
  $('#cartTotal').textContent=unknown&&!total()?'À confirmer':money(total())+(unknown?' +':'');
  $('#cartNote').hidden=!unknown;
}

// ----- WhatsApp -----
function whatsapp(text){
  if(!WHATSAPP)return toast('Le numéro WhatsApp n’est pas encore configuré');
  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`,'_blank','noopener');
}
$('#checkout').onclick=()=>whatsapp(`Bonjour IBS Store, je souhaite commander :\n${lines().map(p=>`- ${p.qty} x ${p.name}${p.color&&p.cat!=='Digital'?` (${p.color})`:''} : ${p.price===null?'prix à confirmer':money(p.price*p.qty)}`).join('\n')}${total()?`\nTotal connu : ${money(total())}`:''}`);
document.querySelectorAll('[data-wa]').forEach(b=>b.onclick=()=>whatsapp('Bonjour IBS Store, j’ai une question.'));

// ----- Trouver mon téléphone -----
const questions=[
 {title:'Qu’est-ce qui compte le plus pour vous ?',options:[['photo','Les photos et vidéos'],['jeux','Les jeux et les films'],['batterie','Une batterie qui dure'],['simple','Appels, WhatsApp, simple']]},
 {title:'Quel est votre budget ?',options:[['eco','Petit budget'],['mid','Budget moyen'],['top','Haut de gamme']]}
];
let answers=[];
function renderQuiz(){
  if(answers.length<2){
    const q=questions[answers.length];
    $('#quiz').innerHTML=`<p class="step">Question ${answers.length+1} sur 2</p><h3>${q.title}</h3><div class="options">${q.options.map((o,i)=>`<button data-answer="${i}">${o[1]}</button>`).join('')}</div>${answers.length?'<button class="link" data-restart>Recommencer</button>':''}`;
    return;
  }
  const [use,tier]=answers,phones=products.filter(p=>p.cat==='Téléphones');
  let list=phones.filter(p=>p.uses?.includes(use)&&p.tier===tier),exact=list.length>0;
  if(!exact)list=phones.filter(p=>p.uses?.includes(use)||p.tier===tier);
  const label=(i,v)=>questions[i].options.find(o=>o[0]===v)[1].toLowerCase();
  $('#quiz').innerHTML=`<h3>${exact?'Nos suggestions pour vous':'Les modèles les plus proches'}</h3><div class="rail" tabindex="0" role="group" aria-label="Téléphones conseillés">${(list.length?list:phones).map(card).join('')}</div>
   <div class="quiz-foot"><button class="button primary" data-advice><svg><use href="#i-chat"/></svg>Demander conseil sur WhatsApp</button><button class="link" data-restart>Recommencer</button></div>`;
  $('#quiz').dataset.summary=`Bonjour IBS Store, je cherche un téléphone. Pour moi le plus important : ${label(0,use)}. Mon budget : ${label(1,tier)}. Que me conseillez-vous ?`;
}

// ----- Panneaux -----
let opener=null;
function openPanel(panel,button){closePanels(true);opener=button;panel.inert=false;panel.classList.add('open');$('#overlay').classList.add('show');document.body.classList.add('locked');$('#menuButton').setAttribute('aria-expanded',panel.id==='menuPanel');panel.scrollTop=0;panel.querySelector('[data-close]').focus()}
function closePanels(keep){document.querySelectorAll('.panel').forEach(p=>{p.classList.remove('open');p.inert=true});$('#overlay').classList.remove('show');document.body.classList.remove('locked');$('#menuButton').setAttribute('aria-expanded','false');if(!keep&&opener&&document.contains(opener))opener.focus({preventScroll:true});if(!keep)opener=null}
$('#menuButton').onclick=e=>openPanel($('#menuPanel'),e.currentTarget);
$('#cartButton').onclick=e=>openPanel($('#cartPanel'),e.currentTarget);
$('#overlay').onclick=()=>closePanels();
document.addEventListener('keydown',e=>{if(e.key==='Escape')closePanels()});

let toastTimer;
function toast(text){$('#toast').textContent=text;$('#toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').classList.remove('show'),2400)}

document.addEventListener('click',e=>{
  const t=e.target.closest('[data-open],[data-add],[data-order],[data-color],[data-pack],[data-advice],[data-step],[data-go],[data-answer],[data-restart],[data-close],.panel a');
  if(!t)return;
  const d=t.dataset;
  if(d.open)openFiche(d.open,t);
  if(d.color){ficheColor=d.color;t.parentNode.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b===t));$('#ficheColorName').textContent=d.color}
  if(d.add){const p=byId(d.add);change(`${p.id}|${p.cat==='Digital'?'':ficheColor}`,1);toast('Ajouté au panier')}
  if(d.order){const p=byId(d.order);whatsapp(`Bonjour IBS Store, je souhaite commander : ${p.name}${ficheColor?` (${ficheColor})`:''}. ${p.price===null?'Quel est le prix et est-il disponible ?':`Prix affiché : ${money(p.price)}.`}`)}
  if(d.pack){const k=PACKS[+d.pack];whatsapp(`Bonjour IBS Store, je suis intéressé(e) par le ${k.name} (${k.items.map(byId).map(p=>p.name).join(', ')}). Quel est son prix ?`)}
  if('advice' in d)whatsapp($('#quiz').dataset.summary);
  if(d.step){change(d.key,+d.step);(document.querySelector(`[data-key="${d.key}"][data-step="${d.step}"]`)||$('#cartPanel [data-close]')).focus()}
  if(d.go)go(d.go);
  if(d.answer){answers.push(questions[answers.length].options[+d.answer][0]);renderQuiz()}
  if('restart' in d){answers=[];renderQuiz()}
  if('close' in d||t.matches('.panel a'))closePanels();
});
$('#search').oninput=e=>{query=e.target.value.trim();renderProducts()};
$('#searchButton').onclick=()=>{$('#catalogue').scrollIntoView();$('#search').focus({preventScroll:true})};

// ----- Écran d'entrée : une fois par visite -----
const portail=$('#portail');
let vu=false;try{vu=sessionStorage.getItem('ibs-entree')==='1'}catch{}
function entrer(){portail.classList.add('ouvert');portail.inert=true;document.body.classList.remove('locked');try{sessionStorage.setItem('ibs-entree','1')}catch{}}
if(vu)portail.remove();else{document.body.classList.add('locked');$('#entrer').focus();$('#entrer').onclick=entrer;portail.addEventListener('keydown',e=>{if(e.key==='Escape')entrer()})}

// ----- Accueil de saison : du 1er décembre au 5 janvier -----
const now=new Date(),festive=now.getMonth()===11||(now.getMonth()===0&&now.getDate()<=5);
if(festive){
  $('#heroEyebrow').textContent='Idées cadeaux';
  $('#heroTitle').innerHTML='Les fêtes, <em>version connectée.</em>';
  $('#heroLead').textContent='Téléphones, écouteurs, montres, enceintes : offrez un cadeau qui servira tous les jours.';
}

$('#favoris').innerHTML=products.filter(p=>p.fav).map(card).join('');
renderTiles();renderProducts();renderPacks();renderBrands();renderAvis();renderCart();renderQuiz();
