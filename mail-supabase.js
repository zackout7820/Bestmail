const db = window.bestmailSupabase;
const $ = id => document.getElementById(id);
let user = null;
let profile = null;
let folder = "inbox";
let messages = [];
const labels = { inbox:"Boîte de réception", sent:"Messages envoyés", starred:"Favoris" };
function esc(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[char]));
}
function notice(message) {
  $("toast").textContent = message;
  $("toast").classList.add("show");
  setTimeout(() => $("toast").classList.remove("show"), 3000);
}
async function start() {
  const { data: { session } } = await db.auth.getSession();
  if (!session) { location.replace("auth.html"); return; }
  user = session.user;
  const { data, error } = await db.from("profiles").select("id,username,display_name").eq("id", user.id).single();
  if (error) { notice("Profil introuvable. Contacte l'administrateur."); console.error(error); return; }
  profile = data;
  $("accountName").textContent = profile.display_name;
  $("accountEmail").textContent = profile.username + "@bestmail.com";
  $("welcomeEmail").textContent = profile.username + "@bestmail.com";
  $("avatar").textContent = profile.display_name.slice(0,1).toUpperCase();
  await loadMessages();
}
async function loadMessages() {
  const { data, error } = await db.from("messages").select("id,sender_id,recipient_id,subject,body,created_at,read_at").or("sender_id.eq."+user.id+",recipient_id.eq."+user.id).order("created_at",{ascending:false});
  if (error) { notice("Impossible de charger les messages."); console.error(error); return; }
  messages = data || [];
  await render();
}
async function render() {
  const isSent = folder === "sent";
  const rows = messages.filter(m => folder === "starred" ? false : isSent ? m.sender_id === user.id : m.recipient_id === user.id);
  $("pageTitle").textContent = labels[folder] || labels.inbox;
  $("listTitle").textContent = labels[folder] || labels.inbox;
  $("mailTotal").textContent = rows.length + " message" + (rows.length > 1 ? "s" : "");
  $("inboxCount").textContent = messages.filter(m => m.recipient_id === user.id && !m.read_at).length;
  if (!rows.length) { $("mailList").innerHTML = '<div class="empty">Aucun message pour le moment.</div>'; return; }
  const ids = [...new Set(rows.map(m => m.sender_id === user.id ? m.recipient_id : m.sender_id))];
  const { data: people } = await db.from("profiles").select("id,username,display_name").in("id", ids);
  const byId = Object.fromEntries((people || []).map(p => [p.id,p]));
  $("mailList").innerHTML = rows.map(m => {
    const other = byId[m.sender_id === user.id ? m.recipient_id : m.sender_id] || {username:"membre",display_name:"Membre"};
    const unread = m.recipient_id === user.id && !m.read_at;
    return '<article class="mail-row '+(unread ? "unread" : "")+'" data-id="'+m.id+'"><span class="star">✉</span><div class="mail-avatar">'+esc(other.display_name.slice(0,1).toUpperCase())+'</div><div class="mail-content"><div class="mail-top"><span class="sender">'+esc(other.display_name)+" (@"+esc(other.username)+')</span><span class="date">'+new Date(m.created_at).toLocaleString("fr-CA")+'</span></div><div class="subject">'+esc(m.subject)+'</div><div class="preview">'+esc(m.body)+'</div></div></article>';
  }).join("");
}
document.querySelectorAll(".nav").forEach(button => button.addEventListener("click", () => {
  folder = button.dataset.folder === "sent" ? "sent" : button.dataset.folder === "starred" ? "starred" : "inbox";
  document.querySelectorAll(".nav").forEach(b => b.classList.toggle("active", b === button));
  render();
}));
$("search").addEventListener("input", () => {
  const term = $("search").value.toLowerCase();
  document.querySelectorAll(".mail-row").forEach(row => row.hidden = !row.textContent.toLowerCase().includes(term));
});
$("refreshBtn").addEventListener("click", loadMessages);
$("composeBtn").addEventListener("click", () => $("composeModal").classList.remove("hidden"));
$("closeModal").addEventListener("click", () => $("composeModal").classList.add("hidden"));
$("composeModal").addEventListener("click", e => { if (e.target === $("composeModal")) $("composeModal").classList.add("hidden"); });
$("composeForm").addEventListener("submit", async event => {
  event.preventDefault();
  const button = event.submitter;
  if (button) button.disabled = true;
  try {
    const username = $("to").value.trim().toLowerCase().replace(/@bestmail\.com$/,"");
    const { data: recipient, error: findError } = await db.from("profiles").select("id").eq("username",username).maybeSingle();
    if (findError) throw findError;
    if (!recipient) throw new Error("Aucun compte Bestmail ne correspond à cet identifiant.");
    if (recipient.id === user.id) throw new Error("Tu ne peux pas t'envoyer un message à toi-même.");
    const { error } = await db.from("messages").insert({
      sender_id:user.id, recipient_id:recipient.id,
      subject:$("subject").value.trim(), body:$("body").value.trim()
    });
    if (error) throw error;
    event.target.reset();
    $("composeModal").classList.add("hidden");
    folder = "sent";
    await loadMessages();
    notice("Message envoyé dans Bestmail !");
  } catch (error) { notice(error.message || "Envoi impossible."); }
  finally { if (button) button.disabled = false; }
});
$("logoutBtn").addEventListener("click", async () => { await db.auth.signOut(); location.href = "auth.html"; });
$("homeBtn").addEventListener("click", () => location.href = "index.html");
start();
