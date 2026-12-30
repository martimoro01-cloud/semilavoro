import { useState } from "react";
import { areeDiIntervento, paesiEsteri } from "@/lib/annunci";
import regioniProvince from "@/lib/regioni-province.json";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, HeartHandshake, SearchX } from "lucide-react";
import { SiteLayout } from "@/components/SiteLayout";
import { fetchAnnunci } from "@/lib/annunci-db";
import { AnnuncioCard } from "@/routes/trova-lavoro.$area";

export const Route = createFileRoute("/volontariato")({
  head: () => ({ meta: [{ title: "Opportunità di volontariato — SEMI" }, { name: "description", content: "Scopri gli annunci di volontariato pubblicati dagli enti in ambito educativo." }] }),
  component: Volontariato,
});

const province = [...new Set(Object.values(regioniProvince).flat())].sort((a,b) => a.localeCompare(b,"it"));
const filtroClass = "mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-sm";
function Volontariato() {
  const [luogo,setLuogo] = useState("");
  const [provincia,setProvincia] = useState("");
  const [paese,setPaese] = useState("");
  const [area,setArea] = useState("");
  const { data: annunci = [], isLoading, isError } = useQuery({
    queryKey: ["annunci", "volontariato"],
    queryFn: () => fetchAnnunci({ tipo: "volontario" }),
  });
  const filtrati = annunci.filter(a => (!area || a.area === area) && (luogo !== "italia" || (!a.estero && (!provincia || a.provincia === provincia))) && (luogo !== "estero" || (a.estero && (!paese || a.paese === paese))));
  return <SiteLayout><section className="mx-auto max-w-4xl px-6 py-16">
    <Link to="/" className="inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground"><ArrowLeft className="h-4 w-4" /> Torna alla homepage</Link>
    <div className="mt-9 flex items-center gap-3"><HeartHandshake className="h-8 w-8 text-primary" /><p className="text-xs font-bold uppercase tracking-widest text-primary">Non solo annunci di lavoro</p></div>
    <h1 className="mt-4 text-4xl font-bold md:text-5xl">Opportunità di volontariato</h1>
    <p className="mt-4 text-lg text-muted-foreground">Scopri le opportunità di volontariato proposte dagli enti in ambito educativo. Per candidarti, allega una lettera motivazionale; puoi anche aggiungere un messaggio facoltativo.</p>
    <div className="mt-8 rounded-3xl border border-border bg-card p-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-medium">Località<select className={filtroClass} value={luogo} onChange={e => {setLuogo(e.target.value);setProvincia("");setPaese("");}}><option value="">Tutte le località</option><option value="italia">Italia</option><option value="estero">Estero</option></select></label>
        {luogo === "italia" && <label className="text-sm font-medium">Provincia<select className={filtroClass} value={provincia} onChange={e => setProvincia(e.target.value)}><option value="">Tutte le province</option>{province.map(p => <option key={p}>{p}</option>)}</select></label>}
        {luogo === "estero" && <label className="text-sm font-medium">Paese<select className={filtroClass} value={paese} onChange={e => setPaese(e.target.value)}><option value="">Tutti i Paesi</option>{paesiEsteri.map(p => <option key={p}>{p}</option>)}</select></label>}
        <label className="text-sm font-medium">Area di intervento<select className={filtroClass} value={area} onChange={e => setArea(e.target.value)}><option value="">Tutte le aree</option>{areeDiIntervento.map(a => <option key={a.slug}>{a.nome}</option>)}</select></label>
      </div>
      <button type="button" className="mt-4 text-sm font-semibold text-primary underline" onClick={() => {setLuogo("");setProvincia("");setPaese("");setArea("");}}>Azzera filtri</button>
    </div>
    {isLoading && <p className="mt-10 text-muted-foreground">Caricamento opportunità...</p>}
    {isError && <p role="alert" className="mt-10 text-destructive">Impossibile caricare le opportunità. Verifica l'attivazione della nuova categoria nel database.</p>}
    {!isLoading && !isError && filtrati.length === 0 && <div className="mt-12 rounded-3xl border border-border bg-card p-12 text-center"><SearchX className="mx-auto h-7 w-7 text-primary" /><p className="mt-4 font-bold">{annunci.length ? 'Nessuna opportunità corrisponde ai filtri selezionati.' : 'Nessuna opportunità disponibile per ora.'}</p></div>}
    <div className="mt-10 grid gap-6">{[...filtrati].sort((a,b) => Number(!!b.in_primo_piano) - Number(!!a.in_primo_piano)).map(annuncio => <AnnuncioCard key={annuncio.id} annuncio={annuncio} />)}</div>
  </section></SiteLayout>;
}
