import { useState, type FormEvent } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { useQuery } from "@tanstack/react-query";
import { fetchAnnunci } from "@/lib/annunci-db";
import { areeDiIntervento } from "@/lib/annunci";
import { supabase } from "@/integrations/supabase/client";
import { useAccount } from "@/hooks/use-account";
import { Button } from "@/components/ui/button";
import { Megaphone, Search, MapPin, Clock, ArrowRight, Mail, Star, HeartHandshake } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "semi — Il lavoro educativo cresce qui" },
      {
        name: "description",
        content:
          "semi è il punto d'incontro tra chi lavora nel sociale e chi sta cercando proprio te. Pubblica un annuncio o trova lavoro in ambito educativo.",
      },
      { property: "og:title", content: "semi — Il lavoro educativo cresce qui" },
      {
        property: "og:description",
        content:
          "Il punto d'incontro tra chi lavora nel sociale e chi sta cercando proprio te.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=Nunito+Sans:wght@400;600;700&display=swap",
      },
    ],
  }),
  component: Index,
});

function Index() {
  const { data: annunciInPrimoPiano = [] } = useQuery({ queryKey: ["annunci", "primo-piano"], queryFn: () => fetchAnnunci({ primoPiano: true }) });
  return (
    <SiteLayout>
      {/* Hero */}
      <section className="relative overflow-hidden bg-background">
        {/* Motivo grafico astratto: archi e trame, anziché illustrazioni botaniche */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -left-48 top-12 h-[540px] w-[540px] rounded-full border-[70px] border-[#B8D7A8]/40" />
          <div className="absolute -right-56 -top-48 h-[680px] w-[680px] rounded-full border-[90px] border-[#E3AD57]/[0.16]" />
        </div>
        <div className="relative mx-auto flex min-h-[560px] max-w-6xl flex-col items-center justify-center px-6 pb-24 pt-20 text-center md:min-h-[660px] md:pb-32 md:pt-24">
          <h1 className="max-w-4xl text-5xl font-bold leading-[1.08] tracking-tight sm:text-6xl md:text-7xl lg:text-[5.5rem]">
            Il lavoro educativo
            <br />
            cresce qui
          </h1>
          <p className="mx-auto mt-7 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg md:text-xl">
            Il punto d'incontro tra chi lavora nel sociale e chi sta cercando
            proprio te.
          </p>
          <div className="mx-auto mt-10 grid w-full max-w-3xl auto-rows-fr gap-4 sm:grid-cols-2 md:gap-6">
            <Link
              to="/pubblica-annuncio"
              className="group flex min-h-28 w-full items-center justify-between gap-3 rounded-[1.75rem] border border-primary/10 bg-primary px-4 py-6 text-left text-lg font-bold leading-tight text-primary-foreground shadow-xl shadow-primary/10 transition-all hover:-translate-y-1 hover:shadow-2xl hover:shadow-primary/15 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary sm:px-5 md:text-xl lg:px-7 lg:text-2xl"
            >
              <span className="flex min-w-0 items-center gap-3">
                <Megaphone aria-hidden="true" className="h-7 w-7 shrink-0 md:h-8 md:w-8" />
                Pubblica annuncio
              </span>
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary-foreground/20 transition-transform group-hover:translate-x-1">
                <ArrowRight aria-hidden="true" className="h-5 w-5" />
              </span>
            </Link>
            <Link
              to="/trova-lavoro"
              className="group flex min-h-28 w-full items-center justify-between gap-3 rounded-[1.75rem] border border-primary/10 bg-primary px-4 py-6 text-left text-lg font-bold leading-tight text-primary-foreground shadow-xl shadow-primary/10 transition-all hover:-translate-y-1 hover:shadow-2xl hover:shadow-primary/15 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary sm:px-5 md:text-xl lg:px-7 lg:text-2xl"
            >
              <span className="flex min-w-0 items-center gap-3">
                <Search aria-hidden="true" className="h-7 w-7 shrink-0 md:h-8 md:w-8" />
                Trova lavoro
              </span>
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary-foreground/20 transition-transform group-hover:translate-x-1">
                <ArrowRight aria-hidden="true" className="h-5 w-5" />
              </span>
            </Link>
          </div>
          <div className="mt-16 h-px w-16 bg-brand-green/50" aria-hidden="true" />
        </div>
      </section>

      {/* Annunci in primo piano */}
      <section id="annunci" className="scroll-mt-24 border-t border-border bg-muted/30 py-20 md:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex items-end justify-between gap-4">
            <h2 className="text-3xl font-bold md:text-4xl">
              <span className="mb-3 block font-sans text-xs font-bold uppercase tracking-[0.2em] text-brand-green">Opportunità selezionate</span>
              Annunci in primo piano
            </h2>

          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {annunciInPrimoPiano.map((annuncio) => (
              <article
                key={annuncio.id}
                className="group flex flex-col rounded-[2rem] border border-border bg-card p-8 shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/10"
              >
                <span className="inline-flex w-fit rounded-full bg-primary px-3 py-1 text-xs font-semibold uppercase tracking-wide text-primary-foreground">
                  {annuncio.area}
                </span>
                <h3 className="mt-4 flex-1 text-xl font-bold leading-snug">
                  {annuncio.titolo}
                </h3>
                <div className="mt-5 flex items-center gap-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1.5">
                    <MapPin className="h-4 w-4 text-primary" />
                    {annuncio.sede}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Clock className="h-4 w-4 text-primary" />
                    {annuncio.orario}
                  </span>
                </div>
                {(() => {
                  const area = areeDiIntervento.find(a => a.nome === annuncio.area);
                  const className = "mt-6 flex h-9 w-9 items-center justify-center self-end rounded-full bg-primary/15 text-primary transition-transform group-hover:translate-x-1";
                  return area ? (
                    <Link to="/trova-lavoro/$area" params={{ area: area.slug }} hash={`annuncio-${annuncio.id}`} aria-label={`Visualizza annuncio: ${annuncio.titolo}`} className={className}>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  ) : (
                    <Link to="/trova-lavoro" aria-label="Vedi tutti gli annunci" className={className}>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  );
                })()}
              </article>
            ))}
          </div>
          <div className="mt-8 flex justify-center">
            <Link to="/annunci-in-primo-piano" className="inline-flex items-center gap-2 rounded-full border border-primary px-6 py-3 text-sm font-semibold text-primary transition-colors hover:bg-primary/10">Vedi tutti gli annunci in primo piano <ArrowRight className="h-4 w-4"/></Link>
          </div>
        </div>
      </section>

      {/* Concorsi e bandi */}
      <section className="border-t border-border bg-primary/[0.06] py-20 md:py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 md:grid-cols-[1fr_auto]">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">Non solo annunci di lavoro</p>
            <h2 className="mt-3 max-w-2xl text-4xl font-bold leading-tight md:text-5xl">Nuove opportunità. <span className="font-display italic text-primary">Nuove strade.</span></h2>
            <p className="mt-5 max-w-xl leading-relaxed text-muted-foreground">Scopri le opportunità di volontariato nel terzo settore e metti la tua motivazione al servizio della comunità.</p>
          </div>
          <Link to="/volontariato" className="inline-flex items-center justify-center gap-3 rounded-full bg-primary px-7 py-4 font-bold text-primary-foreground transition-transform hover:-translate-y-1"><HeartHandshake className="h-5 w-5" /> Esplora il volontariato <ArrowRight className="h-5 w-5" /></Link>
        </div>
      </section>
      {/* Recensioni della comunità, pubblicate immediatamente */}
      <Recensioni />
      
      {/* Contatti */}
      <section id="contatti" className="scroll-mt-24 border-t border-border bg-muted/30 py-20 md:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-3xl font-bold md:text-4xl"><span className="mb-3 block font-sans text-xs font-bold uppercase tracking-[0.2em] text-brand-green">Restiamo in contatto</span>Contatti</h2>
          <div className="mt-8 max-w-xl rounded-3xl border border-border bg-card p-7">
            <h3 className="text-xl font-bold">Hai domande?</h3>
            <p className="mt-2 text-muted-foreground">
              Scrivici per informazioni, supporto o segnalazioni.
            </p>
            <a
              href="mailto:info@semilavoro.it"
              className="mt-5 inline-flex items-center gap-2 font-semibold text-primary underline"
            >
              <Mail className="h-4 w-4" />
              info@semilavoro.it
            </a>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}

function Recensioni() {
  const { user, tipo } = useAccount();
  const [aperto, setAperto] = useState(false);
  const [valutazione, setValutazione] = useState(5);
  const [sending, setSending] = useState(false);
  const [messaggio, setMessaggio] = useState("");
  const { data: recensioni = [], refetch, isError } = useQuery({
    queryKey: ["recensioni", "pubbliche"],
    queryFn: async () => {
      const { data, error } = await supabase.from("recensioni").select("id, nome, ruolo, testo, valutazione, created_at").eq("approvata", true).order("created_at", { ascending: false }).limit(6);
      if (error) throw error;
      return data;
    },
    retry: false,
  });
  async function invia(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!user || (tipo !== "educatore" && tipo !== "servizio")) return;
    const form = event.currentTarget;
    const fields = new FormData(form);
    const nome = String(fields.get("nome") || "").trim();
    const testo = String(fields.get("testo") || "").trim();
    if (nome.length < 2 || nome.length > 100 || testo.length < 20 || testo.length > 1200) {
      setMessaggio("Inserisci un nome valido e una recensione tra 20 e 1200 caratteri.");
      return;
    }
    setSending(true);
    setMessaggio("");
    const { error } = await supabase.from("recensioni").insert({ autore_id: user.id, nome, ruolo: tipo, testo, valutazione, approvata: true });
    setSending(false);
    if (error) return setMessaggio("Invio non riuscito. Il servizio recensioni potrebbe non essere ancora attivo.");
    form.reset();
    setValutazione(5);
    setAperto(false);
    setMessaggio("Grazie! La tua recensione è stata pubblicata.");
    void refetch();
  }
  return (
    <section id="dicono-di-noi" className="scroll-mt-24 border-t border-border bg-background py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <span className="mb-3 block text-xs font-bold uppercase tracking-[0.2em] text-brand-green">Le esperienze della comunità</span>
            <h2 className="text-3xl font-bold md:text-4xl">Le vostre recensioni</h2>
            <p className="mt-3 max-w-2xl text-muted-foreground">Racconta la tua esperienza con SEMI. Le recensioni vengono pubblicate subito dopo l’invio.</p>
          </div>
          <Button className="rounded-full" onClick={() => setAperto(v => !v)}>{aperto ? "Chiudi" : "Scrivi una recensione"}</Button>
        </div>
        {messaggio && <p role="status" className="mt-5 rounded-xl border border-border p-4 text-sm">{messaggio}</p>}
        {aperto && (
          <div className="mt-8 max-w-2xl rounded-3xl border border-border bg-muted/30 p-6 sm:p-8">
            {!user ? <p>Per lasciare una recensione, <Link to="/auth" className="font-semibold text-primary underline">accedi o registrati</Link> al tuo account.</p> :
            tipo !== "educatore" && tipo !== "servizio" ? <p>Completa il tuo profilo per inviare una recensione.</p> :
            <form onSubmit={invia} className="grid gap-5">
              <div><label htmlFor="review-name" className="text-sm font-semibold">Nome da mostrare *</label><input id="review-name" name="nome" required minLength={2} maxLength={100} className="mt-2 w-full rounded-xl border border-input bg-background px-4 py-3" placeholder="Il tuo nome o nome del servizio" /></div>
              <fieldset><legend className="text-sm font-semibold">Valutazione *</legend><div className="mt-2 flex gap-2">{[1,2,3,4,5].map(n => <button key={n} type="button" onClick={() => setValutazione(n)} aria-label={`${n} stelle`} aria-pressed={valutazione === n} className="rounded-lg p-1 focus-visible:outline-2 focus-visible:outline-primary"><Star className={`h-7 w-7 ${n <= valutazione ? "fill-primary text-primary" : "text-muted-foreground"}`} /></button>)}</div></fieldset>
              <div><label htmlFor="review-text" className="text-sm font-semibold">La tua esperienza *</label><textarea id="review-text" name="testo" required minLength={20} maxLength={1200} rows={5} className="mt-2 w-full rounded-xl border border-input bg-background px-4 py-3" placeholder="Che cosa hai apprezzato? Cosa potremmo migliorare?" /></div>
              <p className="text-xs text-muted-foreground">La recensione sarà pubblicata immediatamente. Non inserire dati personali di altre persone.</p>
              <Button type="submit" disabled={sending} className="w-fit rounded-full">{sending ? "Invio in corso..." : "Invia recensione"}</Button>
            </form>}
          </div>
        )}
        {isError && <p className="mt-8 text-sm text-muted-foreground">Le recensioni non sono ancora disponibili.</p>}
        {!isError && recensioni.length === 0 && <div className="mt-9 rounded-3xl border border-dashed border-border p-8 text-center text-muted-foreground">Non ci sono ancora recensioni pubblicate. La tua potrebbe essere la prima!</div>}
        <div className="mt-9 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {recensioni.map(r => <article key={r.id} className="flex flex-col rounded-3xl border border-border bg-card p-7 shadow-sm">
            <div className="flex gap-1" aria-label={`${r.valutazione} stelle su 5`}>{[1,2,3,4,5].map(n => <Star key={n} className={`h-4 w-4 ${n <= r.valutazione ? "fill-primary text-primary" : "text-muted-foreground/30"}`} />)}</div>
            <p className="mt-5 flex-1 whitespace-pre-line leading-relaxed text-foreground">{r.testo}</p>
            <div className="mt-6 border-t border-border pt-4"><p className="font-semibold">{r.nome}</p><p className="text-xs text-muted-foreground">{r.ruolo === "servizio" ? "Servizio educativo" : "Educatore / operatore"}</p></div>
          </article>)}
        </div>
        <div className="mt-8 flex justify-center">
          <Link to="/recensioni" className="inline-flex items-center gap-2 rounded-full border border-primary px-6 py-3 text-sm font-semibold text-primary transition-colors hover:bg-primary/10">Leggi tutte le recensioni <ArrowRight className="h-4 w-4"/></Link>
        </div>
      </div>
    </section>
  );
}
