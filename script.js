// ===== RÉGLAGES =====
// Numéro WhatsApp de vente, indicatif compris, sans + ni espaces. Exemple : '224XXXXXXXXX'
const WHATSAPP='224662050141';

// Boutique Chariow : les produits avec « buy » s'achètent et se paient directement là-bas.
// Leurs prix sont recopiés ici : à mettre à jour si tu les changes dans Chariow.
const CHARIOW='https://unnykcas.mychariow.shop/';
const COVERS='https://images.chariowcdn.com/cdn-cgi/image/format=auto,onerror=redirect,quality=medium-high,slow-connection-quality=50,width=500/https://assets.chariowcdn.com/assets/store_5tch3ruhqpj4/';

// Pour un produit sans prix, mettre price:null : le bouton devient « Demander le prix » et ouvre WhatsApp.
const products=[
 {id:206,universe:'Digital',name:'Formation MikroTik',category:'Formations tech',type:'250 vidéos · Réseau',price:70000,color:'#b9b3d6',img:'KUpnvxQMbn2lpzEfMlUxDfTuUjqKRyhWj7t2YbXg.jpg',buy:'prd_zhgrcq1n',goals:['learn']},
 {id:207,universe:'Digital',name:'Monétiser son compte TikTok',category:'Formations tech',type:'Formation · Réseaux sociaux',price:50000,color:'#b9b3d6',img:'c9Ey5MywupdsyKoEbUjkADWRpOZ7N6WL3YXIC7Xa.jpg',buy:'prd_6teo4qyl',goals:['learn']},
 {id:209,universe:'Digital',name:'Guide complet Claude IA',category:'Formations tech',type:'Ebook · Intelligence artificielle',price:50000,color:'#b9b3d6',img:'dqRC8XI58X2EgNgfpfhoGMLGSGg4eQFzdBdMxKbN.jpg',buy:'prd_2zfisvba',goals:['learn']},
 {id:1,universe:'Digital',name:'Netflix Premium',category:'Abonnements',type:'1 mois · 4 écrans',price:35000,color:'#c90812',logo:'NETFLIX',goals:['fun']},
 {id:2,universe:'Digital',name:'Spotify Premium',category:'Abonnements',type:'1 mois · Compte individuel',price:18000,color:'#117a37',logo:'Spotify',goals:['fun']},
 {id:3,universe:'Digital',name:'Canva Pro',category:'Abonnements',type:'1 mois · Accès Pro',price:22000,color:'#6b4ce6',logo:'Canva',goals:['work']},
 {id:4,universe:'Digital',name:'Carte cadeau Google Play',category:'Cartes cadeaux',type:'Valeur : 50 000 GNF',price:53000,color:'#1270c2',logo:'Google Play',goals:['gift']},
 {id:5,universe:'Digital',name:'Microsoft 365 Personnel',category:'Logiciels',type:'1 an · 1 utilisateur',price:85000,color:'#1769e0',logo:'Microsoft 365',goals:['work']},
 {id:6,universe:'Digital',name:'Carte cadeau Steam',category:'Jeux',type:'Valeur : 10 €',price:115000,color:'#12354c',logo:'STEAM',goals:['fun','gift']},
 {id:7,universe:'Digital',name:'YouTube Premium',category:'Abonnements',type:'1 mois · Sans publicité',price:23000,color:'#b3261e',logo:'YouTube',goals:['fun']},
 {id:8,universe:'Digital',name:'Carte cadeau Apple',category:'Cartes cadeaux',type:'Valeur : 25 €',price:315000,color:'#40434a',logo:'Apple',goals:['gift']},
 // Exemples à remplacer par les vrais appareils (nom, modèle, prix)
 {id:101,universe:'Électronique',name:'Smartphone',category:'Électronique',type:'Téléphones',price:null,color:'#ffd9c7',art:'d-phone',goals:['gear']},
 {id:102,universe:'Électronique',name:'Écouteurs sans fil',category:'Électronique',type:'Son',price:null,color:'#b9c3ea',art:'d-buds',goals:['gear']},
 {id:103,universe:'Électronique',name:'Montre connectée',category:'Électronique',type:'Montres',price:null,color:'#f6dc94',art:'d-watch',goals:['gear']},
 {id:104,universe:'Électronique',name:'Enceinte Bluetooth',category:'Électronique',type:'Son',price:null,color:'#b9dccb',art:'d-speaker',goals:['gear']},
 {id:105,universe:'Électronique',name:'Batterie externe',category:'Électronique',type:'Énergie',price:null,color:'#ddd0ef',art:'d-power',goals:['gear']},
 {id:106,universe:'Électronique',name:'Chargeur rapide',category:'Électronique',type:'Énergie',price:null,color:'#a9d3e0',art:'d-charger',goals:['gear']}
];
const filters=['Tout','Électronique','Formations tech','Abonnements','Cartes cadeaux','Logiciels','Jeux'];

const rails=[
 {title:'Électronique',go:'Électronique',big:true,has:p=>p.universe==='Électronique'},
 {title:'Formations tech',go:'Formations tech',has:p=>p.buy},
 {title:'Abonnements et cartes',go:'Digital',has:p=>p.universe==='Digital'&&!p.buy}
];

const $=s=>document.querySelector(s);
const money=n=>n.toLocaleString('fr-FR')+' GNF';
const plain=s=>s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');
let active='Tout',query='';

// ----- Catalogue -----
const card=p=>`<article class="product"><div class="product-visual${p.art?' art':''}" style="--color:${p.color}">${p.img?`<img src="${COVERS+p.img}" alt="" loading="lazy">`:p.art?`<svg aria-hidden="true"><use href="#${p.art}"/></svg>`:`<div class="gift" style="--brand:${p.color}"><i></i><span>${p.logo}</span><small>${p.category}</small></div>`}${p.price===null?`<button class="add" data-ask="${p.id}" aria-label="Demander le prix : ${p.name}">Demander le prix</button>`:p.buy?`<a class="add" href="${CHARIOW+p.buy}" target="_blank" rel="noopener" aria-label="Acheter ${p.name}">Acheter</a>`:`<button class="add" data-add="${p.id}" aria-label="Ajouter ${p.name} au panier"><svg aria-hidden="true"><use href="#i-bag"/></svg>Ajouter</button>`}</div><h3>${p.name}</h3><p class="type">${p.type}</p>${p.price===null?'<p class="ask">Prix sur demande</p>':`<p class="price">${money(p.price)}</p>`}</article>`;
function renderProducts(){
  $('#filters').innerHTML=filters.map(f=>`<button data-go="${f}" aria-pressed="${f===active||(f==='Électronique'&&products.some(p=>p.universe===f&&p.type===active))}">${f}</button>`).join('');
  if(active==='Tout'&&!query){
    $('#products').innerHTML=rails.map(r=>`<div class="rail-head"><h3>${r.title}</h3><button data-go="${r.go}">Voir tout</button></div><div class="rail${r.big?' big':''}" tabindex="0" role="group" aria-label="${r.title}">${products.filter(r.has).map(card).join('')}</div>`).join('');
    return;
  }
  const found=products.filter(p=>(active==='Tout'||p.category===active||p.universe===active||p.type===active)&&plain(p.name+p.type+p.category).includes(plain(query)));
  $('#products').innerHTML=found.length?`<div class="grid">${found.map(card).join('')}</div>`:'<p class="none">Aucun produit trouvé. <button data-go="Tout">Voir toute la boutique</button></p>';
}
function go(filter){active=filter;query='';$('#search').value='';renderProducts()}

// ----- Panier (gardé sur l'appareil du client) -----
let cart={};
try{cart=JSON.parse(localStorage.getItem('ibs-cart'))||{}}catch{}
const lines=()=>products.filter(p=>p.price!==null&&cart[p.id]>0).map(p=>({...p,qty:cart[p.id]}));
const total=()=>lines().reduce((sum,p)=>sum+p.price*p.qty,0);
function change(id,step){
  cart[id]=(cart[id]||0)+step;if(cart[id]<1)delete cart[id];
  try{localStorage.setItem('ibs-cart',JSON.stringify(cart))}catch{}
  renderCart();
}
function renderCart(){
  const items=lines();
  $('#cartCount').textContent=items.reduce((n,p)=>n+p.qty,0);
  $('#cartEmpty').hidden=items.length>0;$('#cartFooter').hidden=!items.length;
  $('#cartItems').innerHTML=items.map(p=>`<div class="cart-item"><div class="cart-dot" style="--color:${p.color}"></div><div><b>${p.name}</b><span>${money(p.price*p.qty)}</span></div><div class="qty"><button data-step="-1" data-id="${p.id}" aria-label="Retirer un ${p.name}">−</button><b>${p.qty}</b><button data-step="1" data-id="${p.id}" aria-label="Ajouter un ${p.name}">+</button></div></div>`).join('');
  $('#cartTotal').textContent=money(total());
}

// ----- WhatsApp -----
function whatsapp(text){
  if(!WHATSAPP)return toast('Le numéro WhatsApp n’est pas encore configuré');
  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`,'_blank','noopener');
}
$('#checkout').onclick=()=>whatsapp(`Bonjour IBS Store, je souhaite commander :\n${lines().map(p=>`- ${p.qty} x ${p.name} (${p.type}) : ${money(p.price*p.qty)}`).join('\n')}\nTotal : ${money(total())}`);
document.querySelectorAll('[data-wa]').forEach(b=>b.onclick=()=>whatsapp('Bonjour IBS Store, j’ai une question.'));

// ----- Conseiller -----
const questions=[
 {key:'goal',title:'Que cherchez-vous ?',options:[['learn','Me former'],['fun','Me divertir'],['work','Travailler'],['gift','Offrir un cadeau'],['gear','M’équiper']]},
 {key:'budget',title:'Quel est votre budget ?',options:[[25000,'Jusqu’à 25 000 GNF'],[100000,'Jusqu’à 100 000 GNF'],[Infinity,'Plus de 100 000 GNF']]}
];
let answers=[];
function renderQuiz(){
  // Les appareils n'ont pas encore de prix : pas de question de budget dans ce cas.
  const gear=answers[0]==='gear',done=answers.length===2||gear;
  if(!done){
    const q=questions[answers.length];
    $('#quiz').innerHTML=`<h3>${q.title}</h3><div class="options">${q.options.map((o,i)=>`<button data-answer="${i}">${o[1]}</button>`).join('')}</div>${answers.length?'<button class="link" data-restart>Recommencer</button>':''}`;
    return;
  }
  const match=products.filter(p=>p.goals.includes(answers[0])),within=gear?match:match.filter(p=>p.price<=answers[1]).sort((a,b)=>b.price-a.price);
  const list=within.length?within:[...match].sort((a,b)=>a.price-b.price).slice(0,1);
  $('#quiz').innerHTML=`<h3>${within.length?'Voici notre sélection':'Rien dans ce budget, le plus proche :'}</h3><div class="rail" tabindex="0" role="group" aria-label="Produits conseillés">${list.slice(0,4).map(card).join('')}</div><button class="link" data-restart>Recommencer</button>`;
}

// ----- Panneaux -----
let opener=null;
function openPanel(panel,button){closePanels();opener=button;panel.inert=false;panel.classList.add('open');$('#overlay').classList.add('show');document.body.classList.add('locked');$('#menuButton').setAttribute('aria-expanded',panel.id==='menuPanel');panel.querySelector('[data-close]').focus()}
function closePanels(){document.querySelectorAll('.panel').forEach(p=>{p.classList.remove('open');p.inert=true});$('#overlay').classList.remove('show');document.body.classList.remove('locked');$('#menuButton').setAttribute('aria-expanded','false');if(opener)opener.focus({preventScroll:true});opener=null}
$('#menuButton').onclick=e=>openPanel($('#menuPanel'),e.currentTarget);
$('#cartButton').onclick=e=>openPanel($('#cartPanel'),e.currentTarget);
$('#overlay').onclick=closePanels;
document.addEventListener('keydown',e=>{if(e.key==='Escape')closePanels()});

let toastTimer;
function toast(text){$('#toast').textContent=text;$('#toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').classList.remove('show'),2400)}

document.addEventListener('click',e=>{
  const t=e.target.closest('[data-add],[data-ask],[data-step],[data-go],[data-answer],[data-restart],[data-close],.panel a');
  if(!t)return;
  const d=t.dataset;
  if(d.add){change(+d.add,1);toast('Ajouté au panier')}
  if(d.ask){const p=products.find(p=>p.id===+d.ask);whatsapp(`Bonjour IBS Store, je suis intéressé(e) par ce produit : ${p.name}. Quels modèles avez-vous et à quel prix ?`)}
  if(d.step){change(+d.id,+d.step);(document.querySelector(`[data-id="${d.id}"][data-step="${d.step}"]`)||$('#cartPanel [data-close]')).focus()}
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
  document.body.classList.add('season');
  $('#heroTitle').innerHTML='Les fêtes, <em>version connectée.</em>';
  $('#heroLead').textContent='Téléphones, écouteurs, montres, enceintes : offrez un cadeau qui servira tous les jours.';
}
// ----- Bandeau des marques -----
const brands=['Netflix','Spotify','Canva','Google Play','Microsoft 365','Steam','YouTube','Apple'].map(b=>`<span>${b}</span>`).join('');
$('#brands').innerHTML=`<p>${brands}</p><p aria-hidden="true">${brands}</p>`;

renderProducts();renderCart();renderQuiz();
