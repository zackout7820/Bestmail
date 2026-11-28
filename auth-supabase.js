const db = window.bestmailSupabase;
const $ = id => document.getElementById(id);
let mode = "register";
function setMode(next) {
  mode = next;
  const registering = mode === "register";
  $("heading").textContent = registering ? "Créer un compte" : "Connexion";
  $("intro").textContent = registering ? "Crée ton compte Bestmail." : "Connecte-toi à ton compte Bestmail.";
  $("nameWrap").classList.toggle("hidden", !registering);
  $("usernameWrap").classList.toggle("hidden", !registering);
  $("displayName").required = registering;
  $("username").required = registering;
  $("email").autocomplete = "email";
  $("password").autocomplete = registering ? "new-password" : "current-password";
  $("submitBtn").textContent = registering ? "Créer mon compte →" : "Me connecter →";
  $("registerTab").classList.toggle("active", registering);
  $("loginTab").classList.toggle("active", !registering);
  $("error").textContent = "";
}
$("registerTab").addEventListener("click", () => setMode("register"));
$("loginTab").addEventListener("click", () => setMode("login"));
$("authForm").addEventListener("submit", async event => {
  event.preventDefault();
  const button = $("submitBtn");
  button.disabled = true;
  $("error").textContent = "";
  try {
    const email = $("email").value.trim().toLowerCase();
    const password = $("password").value;
    let result;
    if (mode === "register") {
      const username = $("username").value.trim().toLowerCase();
      const displayName = $("displayName").value.trim();
      if (!/^[a-z0-9_]{3,24}$/.test(username)) throw new Error("Identifiant invalide : 3 à 24 lettres minuscules, chiffres ou _.");
      result = await db.auth.signUp({
        email, password,
        options: { data: { username, display_name: displayName || username } }
      });
      if (result.error) throw result.error;
      $("error").textContent = "Vérifie ta boîte courriel : Supabase peut t'envoyer un lien de confirmation avant la première connexion.";
      $("error").classList.add("success");
      return;
    }
    result = await db.auth.signInWithPassword({ email, password });
    if (result.error) throw result.error;
    location.href = "mail.html";
  } catch (error) {
    $("error").classList.remove("success");
    $("error").textContent = error.message || "Une erreur est survenue.";
  } finally {
    button.disabled = false;
  }
});
db.auth.getSession().then(({ data }) => { if (data.session) location.href = "mail.html"; });
setMode("register");
