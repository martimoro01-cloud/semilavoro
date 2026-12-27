import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, Star } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/recensioni")({
  head: () => ({ meta: [{ title: "Le vostre recensioni — SEMI" }] }),
  component: RecensioniPage,
});
function RecensioniPage() {
  const [ruolo,setRuolo] = useState("");
  const [stelle,setStelle] = useState("");
  const {data: recensioni = [], isLoading, isError} = useQuery({
    queryKey: ["recensioni","tutte",ruolo,stelle],
    queryFn: async () => {
      let query = supabase.from("recensioni").select("id, nome, ruolo, testo, valutazione, created_at").eq("approvata",true).order("created_at",{ascending:false}).order("id",{ascending:false});
      if (ruolo === "educatore" || ruolo === "servizio") query = query.eq("ruolo",ruolo);
      if (stelle) query = query.eq("valutazione",Number(stelle));
      const {data,error} = await query;
      if(error) throw error;
      return data ?? [];
    },
  });
  const filtrate = recensioni;
  const inputClass = "mt-1.5 w-full rounded-md border border-input bg-background px-3 py-2 text-sm";
  return <SiteLayout><section className="mx-auto max-w-6xl px-6 py-16">
    <Link to="/" hash="dicono-di-noi" className="inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground"><ArrowLeft className="h-4 w-4"/> Torna alla homepage</Link>
    <h1 className="mt-6 text-4xl font-bold md:text-5xl">Le vostre recensioni</h1>
    <p className="mt-4 text-lg text-muted-foreground">Scopri le esperienze della comunità di SEMI.</p>
    <Link to="/" hash="dicono-di-noi" className="mt-5 inline-flex rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground">Scrivi una recensione</Link>
    <div className="mt-8 rounded-2xl border border-border bg-card p-5">
      <h2 className="text-lg font-semibold">Filtra le recensioni</h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-medium">Tipologia di utente<select className={inputClass} value={ruolo} onChange={e=>setRuolo(e.target.value)}><option value="">Tutti</option><option value="educatore">Educatore / operatore</option><option value="servizio">Servizio educativo</option></select></label>
        <label className="text-sm font-medium">Valutazione<select className={inputClass} value={stelle} onChange={e=>setStelle(e.target.value)}><option value="">Tutte le valutazioni</option>{[5,4,3,2,1].map(n=><option key={n} value={n}>{n} {n===1?"stella":"stelle"}</option>)}</select></label>
      </div>
      <button type="button" className="mt-4 text-sm font-semibold text-primary underline" onClick={()=>{setRuolo("");setStelle("");}}>Azzera filtri</button>
    </div>
    {isLoading ? <p className="mt-8 text-muted-foreground">Caricamento recensioni...</p> : isError ? <p role="alert" className="mt-8 text-destructive">Impossibile caricare le recensioni. Riprova.</p> : filtrate.length===0 ? <p className="mt-8 text-muted-foreground">Nessuna recensione corrispondente.</p> : <div className="mt-9 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtrate.map(r => <article key={r.id} className="flex flex-col rounded-3xl border border-border bg-card p-7 shadow-sm">
            <div className="flex gap-1" aria-label={`${r.valutazione} stelle su 5`}>{[1,2,3,4,5].map(n => <Star key={n} className={`h-4 w-4 ${n <= r.valutazione ? "fill-[#956214] text-[#956214]" : "text-[#956214]/35"}`} />)}</div>
            <p className="mt-5 flex-1 whitespace-pre-line leading-relaxed text-foreground">{r.testo}</p>
            <div className="mt-6 border-t border-border pt-4"><p className="font-semibold text-[#956214]">{r.nome}</p><p className="text-xs text-muted-foreground">{r.ruolo === "servizio" ? "Servizio educativo" : "Educatore / operatore"}</p></div>
          </article>)}
    </div>}
  </section></SiteLayout>;
}
