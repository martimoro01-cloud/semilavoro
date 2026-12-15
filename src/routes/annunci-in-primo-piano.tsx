import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, SearchX } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import { AnnuncioCard } from "@/routes/trova-lavoro.$area";
import { fetchAnnunci } from "@/lib/annunci-db";
import { areeDiIntervento } from "@/lib/annunci";
import regioniProvince from "@/lib/regioni-province.json";

export const Route = createFileRoute("/annunci-in-primo-piano")({
  head: () => ({ meta: [{ title: "Annunci in primo piano — SEMI" }] }),
  component: PrimoPiano,
});
const locations: Record<string,string[]> = regioniProvince;
const inputClass = "mt-1.5 w-full rounded-md border border-input bg-background px-3 py-2 text-sm";
function PrimoPiano() {
  const {data: annunci = [], isLoading, isError} = useQuery({queryKey:["annunci","tutti-primo-piano"],queryFn:()=>fetchAnnunci({tuttiPrimoPiano:true})});
  const [area,setArea] = useState("");
  const [regione,setRegione] = useState("");
  const [provincia,setProvincia] = useState("");
  const province = [...new Set(regione ? locations[regione] ?? [] : Object.values(locations).flat())].sort((a,b)=>a.localeCompare(b,"it"));
  const filtrati = annunci.filter(a=>(!area || a.area===area) && (!regione || a.regione===regione) && (!provincia || a.provincia===provincia));
  return <SiteLayout><section className="mx-auto max-w-4xl px-6 py-16">
    <Link to="/" hash="annunci" className="inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground"><ArrowLeft className="h-4 w-4"/> Torna alla homepage</Link>
    <h1 className="mt-6 text-4xl font-bold md:text-5xl">Annunci in primo piano</h1>
    <p className="mt-4 text-lg text-muted-foreground">Scopri tutte le opportunità di lavoro in evidenza nel settore educativo e sociale.</p>
    <div className="mt-8 rounded-2xl border border-border bg-card p-5">
      <h2 className="text-lg font-semibold">Filtra gli annunci</h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-3">
        <label className="text-sm font-medium">Area di intervento<select className={inputClass} value={area} onChange={e=>setArea(e.target.value)}><option value="">Tutte le aree</option>{areeDiIntervento.map(a=><option key={a.slug}>{a.nome}</option>)}</select></label>
        <label className="text-sm font-medium">Regione<select className={inputClass} value={regione} onChange={e=>{setRegione(e.target.value);setProvincia("");}}><option value="">Tutte le regioni</option>{Object.keys(locations).sort((a,b)=>a.localeCompare(b,"it")).map(r=><option key={r}>{r}</option>)}</select></label>
        <label className="text-sm font-medium">Provincia<select className={inputClass} value={provincia} onChange={e=>setProvincia(e.target.value)}><option value="">Tutte le province</option>{province.map(p=><option key={p}>{p}</option>)}</select></label>
      </div>
      <button type="button" className="mt-4 text-sm font-semibold text-primary underline" onClick={()=>{setArea("");setRegione("");setProvincia("");}}>Azzera filtri</button>
    </div>
    {isLoading ? <p className="mt-8 text-muted-foreground">Caricamento annunci...</p> : isError ? <p role="alert" className="mt-8 text-destructive">Impossibile caricare gli annunci. Riprova.</p> : filtrati.length===0 ? <div className="mt-12 rounded-3xl border border-border bg-card p-12 text-center"><SearchX className="mx-auto h-7 w-7 text-primary"/><p className="mt-4 font-bold">Nessun annuncio corrispondente.</p></div> : <div className="mt-10 grid gap-6">{filtrati.map(a=><AnnuncioCard key={a.id} annuncio={a}/>)}</div>}
  </section></SiteLayout>;
}
