const initialMails=[
{id:1,from:"L'équipe Bestmail",email:"bonjour@bestmail.example",subject:"Bienvenue sur Bestmail !",preview:"Merci de découvrir notre projet. Cette boîte est actuellement une démonstration...",date:"Aujourd'hui",unread:true,starred:true,folder:"inbox"},
{id:2,from:"Zack",email:"zack@example.com",subject:"Mes idées pour Bestmail",preview:"Une messagerie simple, rapide et accessible à tous.",date:"Hier",unread:true,starred:false,folder:"inbox"},
{id:3,from:"Assistance",email:"aide@example.com",subject:"Conseils pour commencer",preview:"Voici quelques conseils pour découvrir votre nouvel espace.",date:"Lun.",unread:false,starred:false,folder:"inbox"}
];
let mails=JSON.parse(localStorage.getItem("bestmail-mails")||"null")||initialMails;
let currentFolder="inbox";
const titles={inbox:"Boîte de réception",starred:"Favoris",sent:"Messages envoyés",drafts:"Brouillons",trash:"Corbeille"};
const $=id=>document.getElementById(id);
function save(){localStorage.setItem("bestmail-mails",JSON.stringify(mails))}
function render(){
$("pageTitle").textContent=titles[currentFolder];$("listTitle").textContent=titles[currentFolder];
const query=$("search").value.toLowerCase();
const visible=mails.filter(m=>(currentFolder==="starred"?m.starred:m.folder===currentFolder)&&[m.from,m.email,m.subject,m.preview].join(" ").toLowerCase().includes(query));
$("mailTotal").textContent=visible.length+" message"+(visible.length>1?"s":"");
$("inboxCount").textContent=mails.filter(m=>m.folder==="inbox"&&m.unread).length;
$("mailList").innerHTML=visible.length?visible.map(m=>`<article class="mail-row ${m.unread?"unread":""}" data-id="${m.id}"><button class="star ${m.starred?"on":""}" data-star="${m.id}" aria-label="Favori">${m.starred?"★":"☆"}</button><div class="mail-avatar">${m.from.slice(0,1).toUpperCase()}</div><div class="mail-content"><div class="mail-top"><span class="sender">${escapeHtml(m.from)}</span><span class="date">${escapeHtml(m.date)}</span></div><div class="subject">${escapeHtml(m.subject)}</div><div class="preview">${escapeHtml(m.preview)}</div></div></article>`).join(""):'<div class="empty">Aucun message ici pour le moment.</div>';
}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function toast(s){$("toast").textContent=s;$("toast").classList.add("show");setTimeout(()=>$("toast").classList.remove("show"),2600)}
document.querySelectorAll(".nav").forEach(b=>b.addEventListener("click",()=>{currentFolder=b.dataset.folder;document.querySelectorAll(".nav").forEach(x=>x.classList.toggle("active",x===b));render()}));
$("search").addEventListener("input",render);$("refreshBtn").addEventListener("click",()=>{render();toast("Boîte de démonstration actualisée.")});
function openCompose(){$("composeModal").classList.remove("hidden")}
function closeCompose(){$("composeModal").classList.add("hidden")}
$("composeBtn").addEventListener("click",openCompose);$("closeModal").addEventListener("click",closeCompose);
$("composeModal").addEventListener("click",e=>{if(e.target===$("composeModal"))closeCompose()});
$("mailList").addEventListener("click",e=>{const star=e.target.closest("[data-star]");if(star){const m=mails.find(x=>x.id===Number(star.dataset.star));m.starred=!m.starred;save();render();return}const row=e.target.closest(".mail-row");if(row){const m=mails.find(x=>x.id===Number(row.dataset.id));m.unread=false;save();render();toast("Message ouvert (aperçu de démonstration).")}});
$("composeForm").addEventListener("submit",e=>{e.preventDefault();mails.unshift({id:Date.now(),from:"Moi",email:"moi@bestmail.example",subject:$("subject").value,preview:"À : "+$("to").value+" — "+$("body").value,date:"À l'instant",unread:false,starred:false,folder:"sent"});save();e.target.reset();closeCompose();currentFolder="sent";document.querySelectorAll(".nav").forEach(x=>x.classList.toggle("active",x.dataset.folder==="sent"));render();toast("Message ajouté aux messages envoyés (démo).")});
render();