"use client";
import { useRef, useState, type FormEvent } from "react";
import { programs, codingTracks } from "../content/programs";
import { ages } from "../content/registration";
import Icon from "./Icon";
export default function RegistrationForm({ selected, onSelect }: { selected: string; onSelect: (id: string)=>void }) {
  const [status,setStatus] = useState<"idle"|"pending"|"success"|"error"|"invalid">("idle");
  const inFlight = useRef(false);
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault(); if(inFlight.current) return;
    const form=e.currentTarget; const data=Object.fromEntries(new FormData(form));
    inFlight.current=true;setStatus("pending");
    try {
      const response=await fetch("/api/registrations",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(data)});
      if(response.status===400){setStatus("invalid");return;}
      if(!response.ok || !(await response.json()).ok) throw new Error();
      form.reset();onSelect("");setStatus("success");
    } catch {setStatus("error");} finally {inFlight.current=false;}
  }
  return <form className="registration-form" onSubmit={submit} aria-label="Formulari i regjistrimit">
    <h3>Të dhënat e regjistrimit</h3><p className="muted small">Regjistrimi për Janar 2027 është i hapur. -10% për regjistrime deri më 24 dhjetor.</p><p className="muted small">Fushat me * janë të detyrueshme.</p>
    <fieldset disabled={status==="pending"}>
      <div className="form-grid">
        <label>Emri dhe mbiemri i prindit *<input name="parent_name" autoComplete="name" placeholder="Emri dhe mbiemri" maxLength={100} required/></label>
        <label>Telefoni *<input name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="+383 4X XXX XXX" maxLength={40} required/></label>
        <label>Emri dhe mbiemri i fëmijës *<input name="child_name" autoComplete="off" placeholder="Emri dhe mbiemri" maxLength={100} required/></label>
        <label>Mosha *<select name="child_age" defaultValue="" required><option value="" disabled>Zgjidh moshën</option>{ages.map(age=><option key={age} value={age}>{age} vjeç</option>)}</select></label>
        <label className="wide">Programi *<select name="program" value={selected} onChange={e=>onSelect(e.target.value)} required><option value="" disabled>Zgjidh programin</option>{programs.map(p=><option key={p.id} value={p.id}>{p.name} ({p.ages})</option>)}</select></label>
        {selected==="coding" && <label className="wide">Drejtimi i Coding *<select name="coding_track" defaultValue="" required><option value="" disabled>Zgjidh drejtimin</option>{codingTracks.map(t=><option key={t}>{t}</option>)}</select></label>}
      </div>
      <div className="trap" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off"/></label></div>
      <label className="consent"><input name="consent" value="yes" type="checkbox" required/><span>Jam prind/kujdestar i fëmijës dhe pajtohem që të dhënat të përdoren për përpunimin e kësaj kërkese dhe kontaktimin tim.</span></label>
      <button className="button primary submit" type="submit">{status==="pending"?"Duke dërguar...":"Dërgo regjistrimin"}<Icon name="arrow"/></button>
    </fieldset>
    <div aria-live="polite" aria-atomic="true">{status==="success"&&<p className="message success"><Icon name="check"/> Kërkesa u dërgua me sukses. Do t'ju kontaktojmë për konfirmim.</p>}{status==="invalid"&&<p className="message error" role="alert">Kontrolloni të dhënat, veçanërisht numrin e telefonit dhe fushat e detyrueshme.</p>}{status==="error"&&<p className="message error" role="alert">Regjistrimi nuk u konfirmua. Na kontaktoni për të verifikuar kërkesën ose provoni më vonë.</p>}</div>
  </form>;
}
