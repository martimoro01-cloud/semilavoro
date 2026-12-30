import { useState, type FormEvent } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { useQuery } from "@tanstack/react-query";
import { fetchAnnunci } from "@/lib/annunci-db";
import { areeDiIntervento } from "@/lib/annunci";
import { supabase } from "@/integrations/supabase/client";
import { useAccount } from "@/hooks/use-account";
import { Button } from "@/components/ui/button";
import { contactPhotoArt } from "@/assets/contact-photo";
import { Megaphone, Search, MapPin, Clock, ArrowRight, Mail, Star } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "semi — Il lavoro educativo cresce qui" },
      {
        name: "description",
        content:
          "semi è il punto d'incontro tra chi lavora nell'educazione e chi sta cercando proprio te. Pubblica un annuncio o trova lavoro in ambito educativo.",
      },
      { property: "og:title", content: "semi — Il lavoro educativo cresce qui" },
      {
        property: "og:description",
        content:
          "Il punto d'incontro tra chi lavora nell'educazione e chi sta cercando proprio te.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const sectionCtaClass = "inline-flex min-h-11 w-fit max-w-full items-center justify-end gap-2 rounded-full bg-primary px-5 py-3 text-right text-sm font-semibold leading-tight text-black transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#53634d]";

function Index() {
  const { data: annunciInPrimoPiano = [] } = useQuery({ queryKey: ["annunci", "primo-piano"], queryFn: () => fetchAnnunci({ primoPiano: true }) });
  return (
    <SiteLayout>
      {/* Hero — editorial composition */}
      <section className="relative isolate overflow-hidden bg-[#f9e9bd]">
        {/* Motivo grafico astratto: archi e trame, anziché illustrazioni botaniche */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -left-48 top-12 h-[540px] w-[540px] rounded-full border-[70px] border-[#B8D7A8]/40" />
          <div className="absolute -right-56 -top-48 h-[680px] w-[680px] rounded-full border-[90px] border-[#E3AD57]/[0.16]" />
        </div>
        <div className="relative mx-auto flex min-h-[calc(100svh-5.3125rem)] w-full max-w-7xl flex-col items-center justify-start px-6 pt-[clamp(3.5rem,12svh,7rem)] pb-16 text-center sm:px-10 lg:min-h-[calc(100svh-6rem)]">
          <h1 className="relative z-10 mx-auto max-w-6xl text-[clamp(2rem,4vw,3.55rem)] font-semibold leading-[1.13] tracking-[-0.045em] text-[#53634d]">
            Il punto d'incontro tra chi lavora nell'educazione<br className="hidden lg:block" />{" "}
            e chi sta cercando proprio te
          </h1>
          <div className="relative z-20 mx-auto mt-16 grid w-full max-w-[41rem] md:mt-20 grid-cols-2 items-center gap-x-3 sm:gap-x-5">
            {([
              { to: "/pubblica-annuncio", label: "Pubblica annuncio", icon: Megaphone },
              { to: "/trova-lavoro", label: "Trova lavoro", icon: Search },
            ] as const).map(({ to, label, icon: Icon }) => (
              <Link
                key={to}
                to={to}
                className={`group flex h-[112px] w-full min-w-0 flex-col items-center justify-center gap-2 rounded-2xl border border-primary/20 bg-primary px-2 text-center font-sans text-lg font-bold leading-tight text-primary-foreground transition-all hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#53634d] sm:grid sm:grid-cols-[2.75rem_minmax(0,1fr)_1.5rem] sm:gap-2 sm:px-4 sm:text-left sm:text-xl lg:grid-cols-[2.5rem_minmax(0,1fr)_1.25rem] lg:gap-2 lg:px-3 xl:grid-cols-[3.25rem_minmax(0,1fr)_1.5rem] xl:gap-3 xl:px-5 ${to === "/pubblica-annuncio" ? "order-1" : "order-2"}`}
              >
                <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center sm:size-11 xl:size-14">
                  <Icon className="size-9 xl:size-11" strokeWidth={1.65} />
                </span>
                <span className="min-w-0">{label}</span>
                <span aria-hidden="true" className="hidden size-5 place-items-center transition-transform group-hover:translate-x-1 sm:grid">
                  <ArrowRight className="size-5" strokeWidth={1.75} />
                </span>
              </Link>
            ))}
          </div>
        </div>
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-px w-full bg-[#53634d]" />
      </section>

      {/* Annunci in primo piano */}
      <section id="annunci" className="scroll-mt-24 bg-[#f9e9bd] py-20 md:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div>
            <h2 className="text-3xl font-bold md:text-4xl">
              <span className="mb-3 block font-sans text-xs font-bold uppercase tracking-[0.2em] text-brand-green">Opportunità selezionate</span>
              Annunci in primo piano
            </h2>
            <p className="mt-3 max-w-2xl text-muted-foreground">Scopri le opportunità di lavoro nel settore educativo.</p>
            <div className="mt-6">
              <Link to="/annunci-in-primo-piano" className={sectionCtaClass}><span>Vedi tutti gli annunci in primo piano</span><ArrowRight className="h-5 w-5 shrink-0" /></Link>
            </div>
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
                <div className="mt-5 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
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

        </div>
      </section>

      {/* Concorsi e bandi */}
      <section className="border-t border-[#53634d] bg-[#f9e9bd] py-20 md:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-green">Non solo annunci di lavoro</p>
            <h2 className="mt-3 max-w-2xl text-3xl font-bold text-foreground md:text-4xl">Nuove opportunità. Nuove strade.</h2>
            <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">Scopri le opportunità di volontariato in ambito educativo e metti la tua motivazione al servizio della comunità.</p>
            <div className="mt-6">
              <Link to="/volontariato" className={sectionCtaClass}><span>Esplora il volontariato</span><ArrowRight className="h-5 w-5 shrink-0" /></Link>
            </div>
          </div>
        </div>
      </section>
      {/* Recensioni della comunità, pubblicate immediatamente */}
      <Recensioni />
      
      {/* Contatti */}
      <section id="contatti" className="relative isolate overflow-hidden scroll-mt-24 border-t border-[#53634d] bg-[#353e32]">
        <img src={contactPhotoArt} alt="" aria-hidden="true" loading="lazy" decoding="async" className="pointer-events-none absolute inset-0 -z-20 h-full w-full object-cover object-[62%_center] sm:object-center" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[#181d17]/65" />
        <div className="relative mx-auto flex min-h-[24rem] max-w-6xl flex-col items-center justify-center px-6 py-16 text-center sm:min-h-[28rem] md:py-24">
          <h2 className="text-3xl font-bold text-white md:text-4xl"><span className="mb-3 block font-sans text-xs font-bold uppercase tracking-[0.2em] text-brand-green">Restiamo in contatto</span>Contatti</h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-white/95 md:text-lg">
            Scrivici per informazioni, supporto o segnalazioni.
          </p>
          <a href="mailto:info@semilavoro.it" className="mt-7 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 font-semibold text-black transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
            info@semilavoro.it <Mail className="h-5 w-5 shrink-0" />
          </a>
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
    <section id="dicono-di-noi" className="scroll-mt-24 border-t border-[#53634d] bg-[#f9e9bd] py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div>
          <div>
            <span className="mb-3 block text-xs font-bold uppercase tracking-[0.2em] text-brand-green">Le esperienze della comunità</span>
            <h2 className="text-3xl font-bold md:text-4xl">Le vostre recensioni</h2>
            <p className="mt-3 max-w-2xl text-muted-foreground">Racconta la tua esperienza con SEMI. Le recensioni vengono pubblicate subito dopo l’invio.</p>
          </div>
          <div className="mt-6 grid w-fit max-w-full grid-cols-1 gap-3 sm:grid-cols-2">
            <Button className={sectionCtaClass.replace("w-fit", "w-full").replace("justify-end", "justify-center").replace("text-right", "text-center")} onClick={() => setAperto(v => !v)}><span>{aperto ? "Chiudi" : "Scrivi una recensione"}</span><ArrowRight className="h-5 w-5 shrink-0" /></Button>
            <Link to="/recensioni" className={sectionCtaClass.replace("w-fit", "w-full").replace("justify-end", "justify-center").replace("text-right", "text-center")}><span>Leggi tutte le recensioni</span><ArrowRight className="h-5 w-5 shrink-0" /></Link>
          </div>
        </div>
        {messaggio && <p role="status" className="mt-5 rounded-xl border border-border p-4 text-sm">{messaggio}</p>}
        {aperto && (
          <div className="mt-8 max-w-2xl rounded-3xl border border-border bg-background p-6 sm:p-8">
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

      </div>
    </section>
  );
}
