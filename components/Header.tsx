"use client";
import { useState } from "react";
import Image from "next/image";
import Icon from "./Icon";
const links = [["#ballina", "Ballina"], ["#programet", "Programet"], ["#rreth-nesh", "Rreth nesh"], ["#kontakti", "Kontakti"]];
export default function Header() {
 const [open,setOpen] = useState(false);
 return <header className="header"><div className="container nav-inner"><a href="#ballina" className="logo" aria-label="Young Engineers Prishtina — Ballina" onClick={()=>setOpen(false)}><Image src="/images/logo.png" alt="Young Engineers" width={176} height={92} priority/><span>PRISHTINA</span></a><button className="menu-toggle" aria-label={open?"Mbyll menunë":"Hap menunë"} aria-expanded={open} aria-controls="navigation" onClick={()=>setOpen(!open)}><Icon name={open?"close":"menu"}/></button><nav id="navigation" className={open?"nav-links open":"nav-links"} aria-label="Navigimi kryesor">{links.map(([href,label])=><a key={href} href={href} onClick={()=>setOpen(false)}>{label}</a>)}<a className="button primary nav-cta" href="#regjistrimi" onClick={()=>setOpen(false)}>Regjistrohu <Icon name="arrow" size={18}/></a></nav></div></header>;
}
