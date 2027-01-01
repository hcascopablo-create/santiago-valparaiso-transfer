const endpoint = "https://embudo-transfer.peppyemery6.chatgpt.site/api/manual-paypal";
const headers = { "Cache-Control": "no-store" };
const answer = (payload: unknown, status: number) => Response.json(payload, { status, headers });
export async function forwardBooking(request: Request, sender: typeof fetch = fetch) {
  if (!request.headers.get("content-type")?.startsWith("application/json") || request.headers.get("sec-fetch-site") === "cross-site")
    return answer({error:"invalid_request"},400);
  try {
    const raw = await request.text();
    if (raw.length > 8000) return answer({error:"request_too_large"},413);
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed) || parsed.consent !== true || typeof parsed.requestKey !== "string")
      return answer({error:"invalid_request"},400);
    // Fixed upstream; no visitor data is written to analytics, logs or a second database.
    // Never follow login redirects or forward cookies, authentication, or arbitrary headers.
    const response = await sender(endpoint, {
      method:"POST", redirect:"error", cache:"no-store", signal:AbortSignal.timeout(12000),
      headers:{"Content-Type":"application/json","Accept":"application/json"},
      body:JSON.stringify({trip:parsed.trip,name:parsed.name,email:parsed.email,phone:parsed.phone,consent:parsed.consent,requestKey:parsed.requestKey}),
    });
    if (!response.headers.get("content-type")?.includes("application/json")) return answer({error:"service_unavailable"},503);
    const payload = await response.json();
    if (!response.ok) {
      const known = ["invalid_request","invalid_phone","pickup_unavailable","request_conflict","request_limit"].includes(payload?.error);
      return answer({error:known?payload.error:"service_unavailable"},known?response.status:503);
    }
    const receipt = payload?.request;
    if (payload?.guest !== true || typeof receipt?.code !== "string" || !/^EMB-MP-[A-F0-9]{16}$/.test(receipt.code) ||
        typeof receipt.status !== "string" || !["requested","awaiting_payment","confirmed_manually","cancelled"].includes(receipt.status))
      return answer({error:"service_unavailable"},503);
    return answer({code:receipt.code,status:receipt.status,fixedUsd:typeof receipt.fixedUsd==="number"?receipt.fixedUsd:undefined},201);
  } catch { return answer({error:"service_unavailable"},503); }
}
