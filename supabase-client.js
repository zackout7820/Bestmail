// Bestmail — connexion Supabase (clé publique uniquement).
// La clé publishable est destinée au navigateur. Ne jamais ajouter une clé service_role ici.
const BESTMAIL_SUPABASE_URL = "https://neodxfbjdaeftaqdsvmg.supabase.co";
const BESTMAIL_SUPABASE_KEY = "sb_publishable_sD0b-um-MG84LBcu_vWSLg_Nx-tIjgk";
window.bestmailSupabase = window.supabase.createClient(BESTMAIL_SUPABASE_URL, BESTMAIL_SUPABASE_KEY);
