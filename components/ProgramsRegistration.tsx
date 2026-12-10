"use client";
import { useRef, useState } from "react";
import Image from "next/image";
import { programs, type Program } from "../content/programs";
import RegistrationForm from "./RegistrationForm";
import Icon from "./Icon";

function ProgramDetails({ program }: { program: Program }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const dialogId = `program-details-${program.id}`;
  const titleId = `${dialogId}-title`;

  return (
    <div className="program-details">
      <button
        type="button"
        className="program-more"
        aria-haspopup="dialog"
        aria-label={`Më shumë për ${program.name}`}
        {...{ commandfor: dialogId, command: "show-modal" }}
        onClick={(event) => {
          if (!("commandForElement" in event.currentTarget)) dialog.current?.showModal();
        }}
      >
        Më shumë... <Icon name="arrow" size={15} />
      </button>
      <dialog id={dialogId} ref={dialog} className="program-dialog" aria-labelledby={titleId}>
        <form method="dialog">
          <button type="submit" className="program-dialog-close" aria-label="Mbyll" autoFocus>
            <Icon name="close" size={22} />
          </button>
        </form>
        <div className="program-dialog-art">
          <Image
            src="/images/program-workshop.webp"
            alt=""
            fill
            sizes="(max-width: 632px) calc(100vw - 32px), 600px"
          />
        </div>
        <div className="program-dialog-body">
          <p className="program-dialog-category">{program.category}</p>
          <h3 id={titleId}>{program.name}</h3>
          <div className="program-dialog-meta">
            <span><Icon name="people" size={16} />{program.ages}</span>
            {program.duration && <span><Icon name="clock" size={16} />{program.duration}</span>}
          </div>
          <p>{program.details}</p>
        </div>
      </dialog>
    </div>
  );
}

export default function ProgramsRegistration() {
 const [selected,setSelected]=useState("");
 return <>
 <section className="section programs" id="programet"><div className="container"><div className="section-heading"><div><span className="eyebrow"><i/> MËSO. NDËRTO. KRIJO.</span><h2>Një program për çdo <span>kuriozitet.</span></h2><p>Zbuloni programet tona të inxhinierisë, robotikës dhe kodimit.</p></div></div><div className="program-grid">{programs.map(p=><article className={`program-card ${p.color}`} key={p.id}><div className="program-art"><span className="category">{p.category}</span><Image src={p.image} alt="Ilustrim i projektit STEM" width={400} height={220} sizes="(max-width: 600px) 90vw, (max-width: 1000px) 45vw, 25vw"/></div><div className="program-body"><div className="program-meta"><span><Icon name="people" size={16}/>{p.ages}</span>{p.duration&&<span><Icon name="clock" size={16}/>{p.duration}</span>}</div><h3>{p.name}</h3><p>{p.description}</p><ProgramDetails program={p}/><a href="#regjistrimi" onClick={()=>setSelected(p.id)} className="program-button">Regjistrohu <Icon name="arrow" size={19}/></a></div></article>)}</div></div></section>
 <section className="section registration" id="regjistrimi"><div className="container registration-layout"><div className="registration-copy"><span className="eyebrow light"><i/> FILLIMI I NJË AVENTURE</span><h2>Ide të vogla.<br/><em>Mundësi të mëdha.</em></h2><p>Ndihmojeni fëmijën tuaj të zbulojë botën e teknologjisë dhe inxhinierisë. Plotësoni formularin dhe ne do t'ju kontaktojmë për detajet.</p><div className="steps">{[["01","Zgjidh programin","Sipas moshës dhe interesave."],["02","Plotëso formularin","Na dërgo të dhënat e kontaktit."],["03","Prit konfirmimin","Ekipi ynë do t'ju kontaktojë."]].map(([n,t,d])=><div key={n}><span>{n}</span><div><strong>{t}</strong><p>{d}</p></div></div>)}</div><small>Kërkesa nuk garanton një vend derisa ekipi ta konfirmojë.</small></div><RegistrationForm selected={selected} onSelect={setSelected}/></div></section>
 </>;
}
