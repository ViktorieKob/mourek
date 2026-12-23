// Přihlášení přes Face ID nebo otisk. Ověří podpis z telefonu a teprve pak pustí hráče k účtu.
import { verifyAuthenticationResponse, verifyRegistrationResponse } from "npm:@simplewebauthn/server@14.2.1";

const RP = "viktoriekob.github.io", ORIGIN = "https://viktoriekob.github.io";
const URL0 = Deno.env.get("SUPABASE_URL")!;
const KEY = (() => {
  try { const k = JSON.parse(Deno.env.get("SUPABASE_SECRET_KEYS") ?? "{}").default; if (k) return k as string; } catch { /* starší projekt */ }
  return Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
})();
const H = { "Access-Control-Allow-Origin": ORIGIN, "Access-Control-Allow-Headers": "content-type, apikey", "Access-Control-Allow-Methods": "POST, OPTIONS", "Content-Type": "application/json", "Vary": "Origin" };
const b64 = (u: Uint8Array) => btoa(String.fromCharCode(...u)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const un64 = (s: string) => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0));
const db = async (f: string, b: Record<string, unknown>) => {
  const h: Record<string, string> = { "Content-Type": "application/json", apikey: KEY };
  if (KEY.startsWith("ey")) h.Authorization = "Bearer " + KEY;
  const r = await fetch(`${URL0}/rest/v1/rpc/${f}`, { method: "POST", headers: h, body: JSON.stringify(b) });
  if (!r.ok) throw new Error(`${f} ${r.status} ${await r.text()}`);
  return await r.json();
};
const out = (x: unknown, status = 200) => new Response(JSON.stringify(x), { status, headers: H });
const vyzvaZ = (o: any) => String(JSON.parse(new TextDecoder().decode(un64(o.response.clientDataJSON))).challenge);

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: H });
  if (req.method !== "POST") return out({ chyba: "METODA" }, 405);
  let b: any;
  try { const t = await req.text(); if (t.length > 20000) return out({ chyba: "DATA" }); b = JSON.parse(t); } catch { return out({ chyba: "DATA" }); }
  try {
    const co = b?.co;
    if (co === "start") {
      if (!["novy", "pridat", "prihl"].includes(b.typ)) return out({ chyba: "DATA" });
      const challenge = b64(crypto.getRandomValues(new Uint8Array(32)));
      const s = await db("k_start", { p_vyzva: challenge, p_typ: b.typ, p_jmeno: b.jmeno ?? null, p_token: b.token ?? null });
      if (s.chyba) return out(s);
      if (b.typ === "prihl") return out({ challenge, rpId: RP, timeout: 120000, userVerification: "required", allowCredentials: [] });
      return out({
        challenge, rp: { id: RP, name: "Mourek" }, timeout: 120000, attestation: "none",
        user: { id: b64(new TextEncoder().encode(s.hrac)), name: s.jmeno, displayName: s.jmeno },
        pubKeyCredParams: [{ type: "public-key", alg: -7 }, { type: "public-key", alg: -257 }],
        excludeCredentials: s.klice.map((id: string) => ({ id, type: "public-key" })),
        authenticatorSelection: { residentKey: "required", requireResidentKey: true, userVerification: "required" },
      });
    }
    if (co === "novy" || co === "pridat") {
      let v, c = "";
      try {
        c = vyzvaZ(b.odpoved);
        v = await verifyRegistrationResponse({ response: b.odpoved, expectedChallenge: c, expectedOrigin: ORIGIN, expectedRPID: RP, requireUserVerification: true, supportedAlgorithmIDs: [-7, -257] });
      } catch (e) { console.warn("novy klic", String(e)); return out({ chyba: "OVERENI" }); }
      if (!v.verified || !v.registrationInfo) return out({ chyba: "OVERENI" });
      const k = v.registrationInfo.credential, p = { p_vyzva: c, p_klic: k.id, p_verejny: b64(k.publicKey), p_pocitadlo: k.counter };
      return out(co === "novy" ? await db("k_novy", p) : await db("k_pridat", { ...p, p_token: b.token ?? null }));
    }
    if (co === "prihl") {
      const id = String(b.odpoved?.id ?? ""), k = await db("k_najdi", { p_klic: id });
      if (!k) return out({ chyba: "KLIC" });
      let v, c = "";
      try {
        c = vyzvaZ(b.odpoved);
        v = await verifyAuthenticationResponse({ response: b.odpoved, expectedChallenge: c, expectedOrigin: ORIGIN, expectedRPID: RP, requireUserVerification: true, credential: { id, publicKey: un64(k.verejny), counter: k.pocitadlo } });
      } catch (e) { console.warn("prihlaseni", String(e)); return out({ chyba: "OVERENI" }); }
      if (!v.verified) return out({ chyba: "OVERENI" });
      return out(await db("k_prihl", { p_vyzva: c, p_klic: id, p_pocitadlo: v.authenticationInfo.newCounter }));
    }
    return out({ chyba: "DATA" });
  } catch (e) {
    console.error(String(e));
    return out({ chyba: "SERVER" }, 500);
  }
});
