
// ==================================================
// SMART ELIMU FOUNDATION
// Supabase Configuration
// Smart Elimu Connect Limited
// ==================================================

const SUPABASE_URL = "https://hhtplinfcdwgahlhurhx.supabase.co";

const SUPABASE_ANON_KEY = "sb_publishable_cOXipkG4wSKIkIHwkP04JA_KunvG7T5";

// Use a different variable name to avoid conflict
// with the Supabase CDN global.
window.foundationClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_ANON_KEY
);
