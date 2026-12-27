import { useState, type FormEvent } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { useQuery } from "@tanstack/react-query";
import { fetchAnnunci } from "@/lib/annunci-db";
import { areeDiIntervento } from "@/lib/annunci";
import { supabase } from "@/integrations/supabase/client";
import { useAccount } from "@/hooks/use-account";
import { Button } from "@/components/ui/button";
import { MapPin, Clock, ArrowRight, Mail, Star, HeartHandshake } from "lucide-react";
import { megaphoneIllustration, searchIllustration } from "@/assets/hero-cta-icons";
import { heroArt, jobsArt, volunteerArt, reviewsArt, contactArt } from "@/assets/home-editorial-art";
import { heroLeftArt, heroRightArt } from "@/assets/hero-side-art";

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
  }),
  component: Index,
});

function Index() {
  const { data: annunciInPrimoPiano = [] } = useQuery({ queryKey: ["annunci", "primo-piano"], queryFn: () => fetchAnnunci({ primoPiano: true }) });
  return (
    <SiteLayout>
      {/* Hero */}
      <section className="relative isolate flex min-h-[calc(100svh-5.3125rem)] flex-col overflow-hidden bg-background sm:min-h-[calc(100svh-6rem)]">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
          <img src={heroLeftArt} alt="" width={520} height={520} className="absolute -left-20 top-[8%] w-[clamp(10rem,25vw,24rem)] select-none opacity-25 sm:-left-16 sm:opacity-40 xl:-left-12 xl:opacity-55" />
          <img src={heroRightArt} alt="" width={520} height={520} className="absolute -right-20 top-[25%] w-[clamp(10rem,25vw,24rem)] select-none opacity-25 sm:-right-16 sm:opacity-40 xl:-right-12 xl:opacity-55" />
          <div className="absolute inset-x-0 bottom-0 flex justify-center overflow-hidden">
            <img src={heroArt} alt="" width={1400} height={306} className="block h-auto w-full min-w-[34rem] max-w-none shrink-0 select-none object-contain object-bottom opacity-80" />
          </div>
        </div>
        <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col items-center justify-center px-6 pb-[clamp(7rem,15vw,12rem)] pt-12 text-center md:pt-14">
          <h1 className="mx-auto max-w-6xl font-display text-[clamp(1.75rem,3.7vw,3.2rem)] font-medium leading-[1.24] tracking-[-0.025em] text-brand-green">
            Il punto d'incontro tra chi lavora nel sociale<br className="hidden sm:block" />{" "}
            e chi sta cercando proprio te
          </h1>
          <div className="mx-auto mt-12 grid w-full max-w-3xl grid-cols-1 gap-4 sm:grid-cols-2 md:mt-14 md:gap-6 lg:mt-[clamp(3rem,7vh,4.5rem)]">
            {([
              { to: "/pubblica-annuncio", label: "Pubblica annuncio", icon: megaphoneIllustration },
              { to: "/trova-lavoro", label: "Trova lavoro", icon: searchIllustration },
            ] as const).map(({ to, label, icon }) => (
              <Link
                key={to}
                to={to}
                className="group grid h-[124px] w-full min-w-0 grid-cols-[3rem_minmax(0,1fr)_2rem] items-center gap-3 rounded-[1.75rem] border border-primary/10 bg-primary px-4 text-left font-sans text-lg font-normal leading-tight text-primary-foreground shadow-lg shadow-primary/10 transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/15 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary sm:h-[136px] md:grid-cols-[3.5rem_minmax(0,1fr)_2.25rem] md:px-5 md:text-xl lg:text-[1.4rem]"
              >
                <span aria-hidden="true" className="grid size-12 place-items-center md:size-14">
                  <img src={icon} alt="" width={128} height={128} className="size-11 object-contain md:size-[3.25rem]" />
                </span>
                <span className="min-w-0">{label}</span>
                <span aria-hidden="true" className="grid size-8 place-items-center rounded-full bg-primary-foreground/15 transition-transform group-hover:translate-x-1 md:size-9">
                  <ArrowRight className="size-5" strokeWidth={1.75} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Annunci in primo piano */}
      <section id="annunci" className="flex min-h-[calc(100svh-5.3125rem)] flex-col justify-start sm:min-h-[calc(100svh-6rem)] scroll-mt-[5.3125rem] bg-muted/30 pb-8 pt-12 sm:scroll-mt-24 md:pb-10 md:pt-14">
        <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col items-center px-6">
          <h2 className="text-center text-4xl font-bold md:text-5xl">
            <span className="mb-3 block font-sans text-xs font-bold uppercase tracking-[0.2em] text-brand-green">Opportunità selezionate</span>
            Annunci in primo piano
          </h2>

          <div className="mt-8 grid w-full gap-6 md:grid-cols-3">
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
          <div aria-hidden="true" className="mt-auto flex w-full justify-center pt-10">
            <img src={jobsArt} alt="" width={480} height={356} loading="lazy" decoding="async" className="w-full max-w-[21rem] object-contain sm:max-w-[26rem] lg:max-w-[31rem]" />
          </div>
        </div>
      </section>

      {/* Concorsi e bandi */}
      <section className="flex min-h-[calc(100svh-5.3125rem)] flex-col justify-start sm:min-h-[calc(100svh-6rem)] border-t border-border bg-primary/[0.06] pb-8 pt-12 md:pb-10 md:pt-14">
        <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col items-center px-6 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">Non solo annunci di lavoro</p>
          <h2 className="mt-3 max-w-3xl text-4xl font-bold leading-tight md:text-5xl">Nuove opportunità. <span className="font-display italic text-primary">Nuove strade.</span></h2>
          <p className="mt-5 max-w-2xl leading-relaxed text-muted-foreground">Scopri le opportunità di volontariato nel terzo settore e metti la tua motivazione al servizio della comunità.</p>
          <Link to="/volontariato" className="mt-8 inline-flex items-center justify-center gap-3 rounded-full bg-primary px-7 py-4 font-bold text-primary-foreground transition-transform hover:-translate-y-1"><HeartHandshake className="h-5 w-5" /> Esplora il volontariato <ArrowRight className="h-5 w-5" /></Link>
          <div aria-hidden="true" className="mt-auto flex w-full justify-center pt-10">
            <img src={volunteerArt} alt="" width={480} height={356} loading="lazy" decoding="async" className="w-full max-w-[21rem] object-contain sm:max-w-[26rem] lg:max-w-[31rem]" />
          </div>
        </div>
      </section>
      {/* Recensioni della comunità, pubblicate immediatamente */}
      <Recensioni />
      
      {/* Contatti */}
      <section id="contatti" className="flex min-h-[calc(100svh-5.3125rem)] flex-col justify-start sm:min-h-[calc(100svh-6rem)] scroll-mt-[5.3125rem] border-t border-border bg-muted/30 pb-8 pt-12 sm:scroll-mt-24 md:pb-10 md:pt-14">
        <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col items-center px-6">
          <h2 className="text-center text-4xl font-bold md:text-5xl"><span className="mb-3 block font-sans text-xs font-bold uppercase tracking-[0.2em] text-brand-green">Restiamo in contatto</span>Contatti</h2>
          <div className="mt-8 w-full max-w-xl rounded-3xl border border-border bg-card p-7 text-center">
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
          <div aria-hidden="true" className="mt-auto flex w-full justify-center pt-10">
            <img src={contactArt} alt="" width={480} height={356} loading="lazy" decoding="async" className="w-full max-w-[21rem] object-contain sm:max-w-[26rem] lg:max-w-[31rem]" />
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
    <section id="dicono-di-noi" className="flex min-h-[calc(100svh-5.3125rem)] flex-col justify-start sm:min-h-[calc(100svh-6rem)] scroll-mt-[5.3125rem] border-t border-border bg-background pb-8 pt-12 sm:scroll-mt-24 md:pb-10 md:pt-14">
      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col items-center px-6">
        <div className="text-center">
          <span className="mb-3 block text-xs font-bold uppercase tracking-[0.2em] text-brand-green">Le esperienze della comunità</span>
          <h2 className="text-4xl font-bold md:text-5xl">Le vostre recensioni</h2>
          <p className="mt-3 max-w-2xl text-muted-foreground">Racconta la tua esperienza con SEMI. Le recensioni vengono pubblicate subito dopo l’invio.</p>
        </div>
        <Button className="mt-6 rounded-full" onClick={() => setAperto(v => !v)}>{aperto ? "Chiudi" : "Scrivi una recensione"}</Button>
        {messaggio && <p role="status" className="mt-5 rounded-xl border border-border p-4 text-sm">{messaggio}</p>}
        {aperto && (
          <div className="mt-8 w-full max-w-2xl rounded-3xl border border-border bg-muted/30 p-6 sm:p-8">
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
        <div className="mt-9 grid w-full gap-5 md:grid-cols-2 lg:grid-cols-3">
          {recensioni.map(r => <article key={r.id} className="flex flex-col rounded-3xl border border-border bg-card p-7 shadow-sm">
            <div className="flex gap-1" aria-label={`${r.valutazione} stelle su 5`}>{[1,2,3,4,5].map(n => <Star key={n} className={`h-4 w-4 ${n <= r.valutazione ? "fill-primary text-primary" : "text-muted-foreground/30"}`} />)}</div>
            <p className="mt-5 flex-1 whitespace-pre-line leading-relaxed text-foreground">{r.testo}</p>
            <div className="mt-6 border-t border-border pt-4"><p className="font-semibold">{r.nome}</p><p className="text-xs text-muted-foreground">{r.ruolo === "servizio" ? "Servizio educativo" : "Educatore / operatore"}</p></div>
          </article>)}
        </div>
        <div className="mt-8 flex justify-center">
          <Link to="/recensioni" className="inline-flex items-center gap-2 rounded-full border border-primary px-6 py-3 text-sm font-semibold text-primary transition-colors hover:bg-primary/10">Leggi tutte le recensioni <ArrowRight className="h-4 w-4"/></Link>
        </div>
        <div aria-hidden="true" className="mt-auto flex w-full justify-center pt-10">
            <img src={reviewsArt} alt="" width={480} height={356} loading="lazy" decoding="async" className="w-full max-w-[21rem] object-contain sm:max-w-[26rem] lg:max-w-[31rem]" />
          </div>
      </div>
    </section>
  );
}
