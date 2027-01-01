"use client";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { whatsappUrl } from "../lib/transfer-routes";

const SCL="Santiago International Airport (SCL)";
const choices=[
  ["santiago-valparaiso","Santiago","Valparaíso",250],
  ["valparaiso-santiago","Valparaíso","Santiago",250],
  ["santiago-vina","Santiago","Viña del Mar",250],
  ["vina-santiago","Viña del Mar","Santiago",250],
  ["airport-santiago",SCL,"Santiago",45],
  ["santiago-airport","Santiago",SCL,45],
  ["airport-valparaiso",SCL,"Valparaíso",250],
  ["valparaiso-airport","Valparaíso",SCL,250],
  ["airport-vina",SCL,"Viña del Mar",250],
  ["vina-airport","Viña del Mar",SCL,250],
  ["santiago-port","Santiago","Valparaíso Cruise Port",250],
  ["port-santiago","Valparaíso Cruise Port","Santiago",250],
  ["other","","",null],
] as const;
const field="w-full min-w-0 rounded-xl border border-slate-300 bg-white px-3 py-3 text-slate-900 outline-none focus:ring-2 focus:ring-teal-700";
const label="block space-y-1 text-sm font-semibold text-slate-700";
const endpoint=(place:string,detail:string)=>place===SCL?SCL:[detail.trim(),place].filter(Boolean).join(", ");
type Receipt={code:string;status:string;fixedUsd?:number|null};
export default function CentralBookingForm({initialRoute="santiago-valparaiso"}:{initialRoute?:string}={}){
 const [flight,setFlight]=useState(""),[flightTime,setFlightTime]=useState(""),[ship,setShip]=useState(""),[notes,setNotes]=useState("");
 const [route,setRoute]=useState<string>(initialRoute),[from,setFrom]=useState(""),[to,setTo]=useState(""),[date,setDate]=useState(""),[time,setTime]=useState(""),[passengers,setPassengers]=useState(1),[bags,setBags]=useState(1),[back,setBack]=useState(false),[returnDate,setReturnDate]=useState(""),[returnTime,setReturnTime]=useState(""),[name,setName]=useState(""),[email,setEmail]=useState(""),[phone,setPhone]=useState(""),[consent,setConsent]=useState(false),[busy,setBusy]=useState(false),[error,setError]=useState(""),[receipt,setReceipt]=useState<Receipt|null>(null);
 const key=useRef<{signature:string,key:string}|null>(null),inFlight=useRef(false);
 useEffect(()=>{const requested=new URLSearchParams(window.location.search).get("route");if(choices.some(x=>x[0]===requested))setRoute(requested!)},[]);
 const choice=choices.find(x=>x[0]===route)??choices[0];
 const airport=choice[1]===SCL||choice[2]===SCL;
 const port=route==="port-santiago"||route==="santiago-port";
 const details=[airport&&flight.trim()?"Flight: "+flight.trim():"",airport&&flightTime?(choice[1]===SCL?"Landing: ":"Departure: ")+flightTime:"",port&&ship.trim()?"Ship: "+ship.trim():"",notes.trim()].filter(Boolean).join("\n");
 const trip={fromZone:choice[1]||"other",toZone:choice[2]||"other",notes:details,from:endpoint(choice[1],from),to:endpoint(choice[2],to),date,time,passengers,bags,returnTrip:back,...(back?{returnDate,returnTime}:{})};
 const fare=back||choice[3]===null?null:choice[3];
 const fallback=whatsappUrl(["TRANSFER REQUEST",trip.from+" → "+trip.to,details,"Pickup (Chile): "+date+" "+time,back?"Return: "+returnDate+" "+returnTime:"","Passengers: "+passengers+" · Bags: "+bags,name?"Name: "+name:"",email?"Email: "+email:"",phone?"WhatsApp: "+phone:"",receipt?"Reference: "+receipt.code:""].filter(Boolean).join("\n"),"central-booking");
 async function submit(e:FormEvent<HTMLFormElement>){
  e.preventDefault();if(inFlight.current)return;setError("");
  const normalized=phone.trim().replace(/[\s()-]/g,"");
  if(normalized&&!/^\+[1-9]\d{7,14}$/.test(normalized)){setError("Enter your WhatsApp number with + and country code, or leave it empty.");return}
  const data={trip,name:name.trim(),email:email.trim(),phone:normalized,consent};
  const signature=JSON.stringify(data);if(key.current?.signature!==signature)key.current={signature,key:crypto.randomUUID()};
  inFlight.current=true;setBusy(true);
  try{
    const r=await fetch("/api/booking",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...data,requestKey:key.current.key})});
    const j=await r.json();
    if(!r.ok||!j.code){setError(j.error==="pickup_unavailable"?"That pickup time is currently unavailable. Choose another time or contact us.":j.error==="invalid_request"?"Please check your trip details and future date and time (Chile).":j.error==="request_limit"?"Too many requests. Please contact us on WhatsApp.":"We couldn't verify your request was saved. Retry without editing your details, or contact us on WhatsApp.");return}
    setReceipt(j);if(j.status==="requested")window.dispatchEvent(new Event("svt-request-received"));
  }catch{setError("We couldn't verify your request was saved. Retry without editing your details, or contact us on WhatsApp.")}
  finally{setBusy(false);inFlight.current=false}
 }
 if(receipt)return <div id="book-transfer" className="space-y-4 rounded-3xl bg-white p-6 text-slate-900 shadow-xl"><h2 className="text-2xl font-bold text-teal-800">{receipt.status==="requested"?"Request received":"Request found"}</h2><p className="font-mono text-sm break-all">{receipt.code}</p><p>{typeof receipt.fixedUsd==="number"?"Fare per vehicle · USD "+receipt.fixedUsd:"Individual quote pending"}</p><p>{receipt.status==="requested"?"We will contact you to confirm availability and arrange commercial PayPal payment. Your ride is not yet confirmed. No payment has been taken.":"Please contact us with your reference to check the current status. No automatic payment was taken."}</p><a className="block rounded-xl border border-green-700 p-3 text-center font-semibold text-green-800" href={fallback} target="_blank" rel="noopener noreferrer">Contact us about this request</a></div>;
 return <div id="book-transfer" className="scroll-mt-6 rounded-3xl bg-white p-5 text-slate-900 shadow-2xl sm:p-7">
  <h2 className="text-2xl font-bold">Request your private transfer</h2><p className="mt-2 text-sm text-slate-600">Choose your route and pickup time. We'll confirm availability before arranging payment.</p>
  <form className="mt-5 space-y-4" onSubmit={submit}>
    <label className={label}>Route<select className={field} value={route} onChange={e=>{setRoute(e.target.value);setFrom("");setTo("");setFlight("");setFlightTime("");setShip("");}}>{choices.map(([value,pickup,destination])=><option key={value} value={value}>{value==="other"?"Other route / destination":pickup+" → "+destination}</option>)}</select></label>
    {choice[1]!==SCL&&<label className={label}>Pickup{choice[1]?" in "+choice[1]:" address and city"}<input className={field} required value={from} onChange={e=>setFrom(e.target.value)} maxLength={190} placeholder="Hotel or exact pickup address"/></label>}
    {choice[2]!==SCL&&<label className={label}>Destination{choice[2]?" in "+choice[2]:" address and city"}<input className={field} required value={to} onChange={e=>setTo(e.target.value)} maxLength={190} placeholder="Hotel or drop-off address"/></label>}
    {airport&&<div className="grid gap-3 sm:grid-cols-2"><label className={label}>Flight number (optional)<input className={field} maxLength={24} value={flight} onChange={e=>setFlight(e.target.value)}/></label><label className={label}>{choice[1]===SCL?"Landing":"Flight departure"} time (optional)<input className={field} type="time" value={flightTime} onChange={e=>setFlightTime(e.target.value)}/></label></div>}
    {port&&<label className={label}>Cruise ship (optional)<input className={field} maxLength={80} value={ship} onChange={e=>setShip(e.target.value)}/></label>}
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2"><label className={label}>Pickup date (Chile)<input className={field} required type="date" value={date} onChange={e=>setDate(e.target.value)}/></label><label className={label}>Preferred pickup time<input className={field} required type="time" value={time} onChange={e=>setTime(e.target.value)}/></label></div>
    <div className="grid grid-cols-2 gap-3"><label className={label}>Passengers<select className={field} value={passengers} onChange={e=>setPassengers(Number(e.target.value))}>{[1,2,3,4].map(x=><option key={x}>{x}</option>)}</select></label><label className={label}>Suitcases<select className={field} value={bags} onChange={e=>setBags(Number(e.target.value))}>{[0,1,2,3,4].map(x=><option key={x}>{x}</option>)}</select></label></div>
    <label className="flex items-center gap-2 text-sm font-semibold"><input type="checkbox" checked={back} onChange={e=>setBack(e.target.checked)}/> Return trip to the same pickup point</label>
    {back&&<div className="grid grid-cols-1 gap-3 sm:grid-cols-2"><label className={label}>Return pickup date<input className={field} required type="date" min={date||undefined} value={returnDate} onChange={e=>setReturnDate(e.target.value)}/></label><label className={label}>Return pickup time<input className={field} required type="time" value={returnTime} onChange={e=>setReturnTime(e.target.value)}/></label></div>}
    <details open={back||undefined}><summary className="cursor-pointer text-sm font-semibold">Add notes or return flight details (optional)</summary><textarea aria-label="Trip notes" className={field} maxLength={500} value={notes} onChange={e=>setNotes(e.target.value)} placeholder="Return flight, special requests or meeting point"/></details>
    <label className={label}>Full name<input className={field} required autoComplete="name" maxLength={120} value={name} onChange={e=>setName(e.target.value)}/></label><label className={label}>Email<input className={field} required type="email" autoComplete="email" maxLength={254} value={email} onChange={e=>setEmail(e.target.value)}/></label><label className={label}>WhatsApp (optional)<input className={field} type="tel" autoComplete="tel" maxLength={30} placeholder="+1 …" value={phone} onChange={e=>setPhone(e.target.value)}/></label>
    <div className="rounded-xl border border-teal-200 bg-teal-50 p-4"><p className="text-xs font-semibold text-teal-900">{fare===null?"Individual quote":"Published one-way fare · per vehicle"}</p><p className="mt-1 text-3xl font-bold text-teal-900">{fare===null?"Request a quote":"USD "+fare}</p><p className="mt-1 text-xs text-slate-700">Subject to availability and route confirmation. No payment is taken now.</p></div>
    <label className="flex items-start gap-2 text-xs leading-relaxed text-slate-700"><input required type="checkbox" checked={consent} onChange={e=>setConsent(e.target.checked)}/> <span>I agree that Santiago Valparaíso Transfer may use these details to manage and contact me about this trip via its Embudo reservation system.</span></label>
    {error&&<p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-800">{error}</p>}
    <button disabled={busy} className="min-h-12 w-full rounded-xl bg-teal-800 px-4 py-3 font-bold text-white hover:bg-teal-900 disabled:opacity-60">{busy?"Sending request…":"Request my transfer"}</button>
    <a href={fallback} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 text-sm font-semibold text-green-800" data-svt-event="whatsapp_click" data-svt-source="central-booking-fallback"><FaWhatsapp/> Prefer WhatsApp? Contact us directly</a>
  </form>
 </div>
}
