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
import { heroBridgeArt, jobsArt, volunteerArt, reviewsArt, contactArt } from "@/assets/home-illustrations-v2";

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
      {/* Reversible editorial duotone for homepage illustrations; original artwork is unchanged. */}
      <svg aria-hidden="true" focusable="false" width={0} height={0} className="pointer-events-none absolute overflow-hidden">
        <defs>
          <filter id="semi-illustration-duotone" colorInterpolationFilters="sRGB">
            <feColorMatrix type="saturate" values="0" />
            <feComponentTransfer>
              <feFuncR type="table" tableValues="0.082 0.180 0.651 0.914 0.976" />
              <feFuncG type="table" tableValues="0.086 0.180 0.553 0.741 0.914" />
              <feFuncB type="table" tableValues="0.075 0.157 0.188 0.325 0.741" />
            </feComponentTransfer>
          </filter>
        </defs>
      </svg>
      {/* Hero — editorial composition */}
      <section className="relative isolate overflow-hidden bg-[#f9e9bd]">
        <div className="mx-auto flex min-h-[calc(100svh-5.3125rem)] w-full max-w-7xl flex-col items-center justify-start px-6 pt-[clamp(2rem,4.5svh,3rem)] pb-[clamp(2rem,6svh,4rem)] text-center sm:px-10 lg:min-h-[calc(100svh-6rem)]">
          <h1 className="relative z-10 mx-auto max-w-6xl text-[clamp(1.65rem,3vw,2.7rem)] font-semibold leading-[1.13] tracking-[-0.045em] text-[#53634d]">
            Il punto d'incontro tra chi lavora nel sociale<br className="hidden lg:block" />{" "}
            e chi sta cercando proprio te
          </h1>
          <div className="relative z-20 mx-auto mt-[clamp(2.75rem,8svh,5rem)] grid w-full max-w-[41rem] grid-cols-2 items-center gap-x-3 sm:gap-x-5">
            {([
              { to: "/pubblica-annuncio", label: "Pubblica annuncio", icon: megaphoneIllustration },
              { to: "/trova-lavoro", label: "Trova lavoro", icon: searchIllustration },
            ] as const).map(({ to, label, icon }) => (
              <Link
                key={to}
                to={to}
                className={`group flex h-[112px] w-full min-w-0 flex-col items-center justify-center gap-2 rounded-2xl border border-primary/20 bg-primary px-2 text-center font-sans text-base font-normal leading-tight text-primary-foreground transition-all hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#53634d] sm:grid sm:grid-cols-[2.75rem_minmax(0,1fr)_1.5rem] sm:gap-2 sm:px-4 sm:text-left sm:text-lg lg:grid-cols-[2.5rem_minmax(0,1fr)_1.25rem] lg:gap-2 lg:px-3 xl:grid-cols-[3.25rem_minmax(0,1fr)_1.5rem] xl:gap-3 xl:px-5 ${to === "/pubblica-annuncio" ? "order-1" : "order-2"}`}
              >
                <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center sm:size-11 xl:size-14">
                  <img src={icon} style={{ filter: "url(#semi-illustration-duotone)" }} alt="" width={128} height={128} className="size-10 object-contain xl:size-[3.25rem]" />
                </span>
                <span className="min-w-0">{label}</span>
                <span aria-hidden="true" className="hidden size-5 place-items-center transition-transform group-hover:translate-x-1 sm:grid">
                  <ArrowRight className="size-5" strokeWidth={1.75} />
                </span>
              </Link>
            ))}
          </div>
          <div aria-hidden="true" className="pointer-events-none relative z-0 -mx-4 mt-[clamp(0.75rem,2svh,1.5rem)] flex w-[calc(100%+2rem)] max-w-7xl flex-1 items-center justify-center sm:mx-auto sm:w-full">
            <img src={heroBridgeArt} style={{ filter: "url(#semi-illustration-duotone)" }} alt="" className="h-auto max-h-[clamp(14rem,46svh,28rem)] w-full select-none object-contain object-bottom" />
          </div>
        </div>
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-px w-full bg-[#53634d]" />
      </section>

      {/* Annunci in primo piano */}
      <section id="annunci" className="scroll-mt-[5.3125rem] bg-[#f9e9bd] text-[#53634d] py-16 sm:scroll-mt-24 md:py-24">
        <div className="mx-auto w-full max-w-7xl px-6 sm:px-10">
          <div className="grid items-center gap-7 md:grid-cols-[1fr_.8fr] md:gap-12">
            <div>
              <h2 className="text-[clamp(2rem,3.8vw,3.3rem)] font-semibold leading-[1.12] tracking-[-0.04em] text-[#53634d]">Annunci in primo piano</h2>
              <p className="mt-4 max-w-md text-base leading-relaxed text-[#53634d] md:text-lg">Scopri le opportunità di lavoro nel settore educativo e sociale.</p>
              <Link to="/annunci-in-primo-piano" className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#53634d] px-6 py-3.5 text-sm font-medium text-[#f9e9bd] transition-colors hover:bg-[#53634d]/90">Vedi tutti gli annunci in primo piano <ArrowRight className="h-4 w-4"/></Link>
            </div>
            <div aria-hidden="true" className="flex min-w-0 items-center justify-center md:justify-end">
            <img src={jobsArt} style={{ filter: "url(#semi-illustration-duotone)" }} alt="" loading="lazy" decoding="async" className="h-auto w-full max-w-[14rem] select-none object-contain sm:max-w-[17rem]" />
          </div>
          </div>
          <div className="mt-9 grid w-full gap-5 md:grid-cols-2 lg:grid-cols-3">
            {annunciInPrimoPiano.map((annuncio) => (
              <article
                key={annuncio.id}
                className="group flex flex-col rounded-2xl border border-[#53634d]/10 bg-background p-6 text-[#53634d] transition-all hover:-translate-y-1 hover:shadow-md"
              >
                <span className="inline-flex w-fit rounded-full bg-primary px-3 py-1 text-xs font-semibold uppercase tracking-wide text-primary-foreground">
                  {annuncio.area}
                </span>
                <h3 className="mt-4 flex-1 text-xl font-bold leading-snug">
                  {annuncio.titolo}
                </h3>
                <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-[#53634d]">
                  <span className="flex items-center gap-1.5">
                    <MapPin className="h-4 w-4 text-[#53634d]" />
                    {annuncio.sede}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Clock className="h-4 w-4 text-[#53634d]" />
                    {annuncio.orario}
                  </span>
                </div>
                {(() => {
                  const area = areeDiIntervento.find(a => a.nome === annuncio.area);
                  const className = "mt-6 flex h-9 w-9 items-center justify-center self-end rounded-full bg-primary/35 text-[#53634d] transition-transform group-hover:translate-x-1";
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
      <div aria-hidden="true" className="h-px w-full bg-[#53634d]" />

      {/* Volontariato */}
      <section className="bg-[#f9e9bd] py-16 md:py-24">
        <div className="mx-auto grid w-full max-w-7xl items-center gap-9 px-6 sm:px-10 md:grid-cols-[1fr_1fr] md:gap-16">
          <div aria-hidden="true" className="flex min-w-0 items-center justify-center order-2 md:order-1 md:justify-start">
            <img src={volunteerArt} style={{ filter: "url(#semi-illustration-duotone)" }} alt="" loading="lazy" decoding="async" className="h-auto w-full max-w-[14rem] select-none object-contain sm:max-w-[17rem]" />
          </div>
          <div className="order-1 md:order-2">
            <h2 className="max-w-xl text-[clamp(2rem,3.8vw,3.3rem)] font-semibold leading-[1.12] tracking-[-0.04em] text-[#53634d]">Nuove opportunità.<br className="hidden md:block"/> Nuove strade.</h2>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-[#53634d] md:text-lg">Scopri le opportunità di volontariato nel terzo settore e metti la tua motivazione al servizio della comunità.</p>
            <Link to="/volontariato" className="mt-7 inline-flex items-center justify-center gap-3 rounded-full bg-[#53634d] px-6 py-4 font-medium text-[#f9e9bd] transition-colors hover:bg-[#53634d]/90"><HeartHandshake className="h-5 w-5" /> Esplora il volontariato <ArrowRight className="h-5 w-5" /></Link>
          </div>
        </div>
      </section>
      <div aria-hidden="true" className="h-px w-full bg-[#53634d]" />

      {/* Recensioni della comunità, pubblicate immediatamente */}
      <Recensioni />
      <div aria-hidden="true" className="h-px w-full bg-[#53634d]" />

      {/* Contatti */}
      <section id="contatti" className="scroll-mt-[5.3125rem] bg-[#f9e9bd] py-16 sm:scroll-mt-24 md:py-24">
        <div className="mx-auto grid w-full max-w-7xl items-center gap-9 px-6 sm:px-10 md:grid-cols-[.9fr_1fr] md:gap-16">
          <div aria-hidden="true" className="flex min-w-0 items-center justify-center order-2 md:order-1 md:justify-start">
            <img src={contactArt} style={{ filter: "url(#semi-illustration-duotone)" }} alt="" loading="lazy" decoding="async" className="h-auto w-full max-w-[14rem] select-none object-contain sm:max-w-[17rem]" />
          </div>
          <div className="order-1 md:order-2">
            <h2 className="text-[clamp(2rem,3.8vw,3.3rem)] font-semibold leading-[1.12] tracking-[-0.04em] text-[#53634d]">Contatti</h2>
            <h3 className="mt-5 text-xl font-medium text-[#53634d]">Hai domande?</h3>
            <p className="mt-2 text-base leading-relaxed text-[#53634d] md:text-lg">Scrivici per informazioni, supporto o segnalazioni.</p>
            <a href="mailto:info@semilavoro.it" className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#53634d] px-6 py-3.5 font-medium text-[#f9e9bd] transition-colors hover:bg-[#53634d]/90">
              <Mail className="h-4 w-4" /> info@semilavoro.it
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
    <section id="dicono-di-noi" className="scroll-mt-[5.3125rem] bg-[#f9e9bd] text-[#53634d] py-16 sm:scroll-mt-24 md:py-24">
      <div className="mx-auto w-full max-w-7xl px-6 sm:px-10">
        <div className="grid items-center gap-7 md:grid-cols-[1fr_.8fr] md:gap-12">
          <div>
            <h2 className="text-[clamp(2rem,3.8vw,3.3rem)] font-semibold leading-[1.12] tracking-[-0.04em] text-[#53634d]">Le vostre recensioni</h2>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-[#53634d] md:text-lg">Racconta la tua esperienza con SEMI. Le recensioni vengono pubblicate subito dopo l’invio.</p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Button className="h-auto rounded-full bg-[#53634d] px-6 py-3.5 font-medium text-[#f9e9bd] hover:bg-[#53634d]/90" onClick={() => setAperto(v => !v)}>{aperto ? "Chiudi" : "Scrivi una recensione"}</Button>
              <Link to="/recensioni" className="inline-flex items-center gap-2 rounded-full bg-[#53634d] px-5 py-3 text-sm font-medium text-[#f9e9bd] transition-colors hover:bg-[#53634d]/90">Leggi tutte le recensioni <ArrowRight className="h-4 w-4"/></Link>
            </div>
          </div>
          <div aria-hidden="true" className="flex min-w-0 items-center justify-center md:justify-end">
            <img src={reviewsArt} style={{ filter: "url(#semi-illustration-duotone)" }} alt="" loading="lazy" decoding="async" className="h-auto w-full max-w-[14rem] select-none object-contain sm:max-w-[17rem]" />
          </div>
        </div>
        {messaggio && <p role="status" className="mt-5 rounded-xl border border-[#53634d]/30 p-4 text-sm">{messaggio}</p>}
        {aperto && (
          <div className="mt-8 w-full max-w-2xl rounded-3xl border border-border bg-background p-6 text-[#53634d] sm:p-8">
            {!user ? <p>Per lasciare una recensione, <Link to="/auth" className="font-semibold text-[#53634d] underline">accedi o registrati</Link> al tuo account.</p> :
            tipo !== "educatore" && tipo !== "servizio" ? <p>Completa il tuo profilo per inviare una recensione.</p> :
            <form onSubmit={invia} className="grid gap-5">
              <div><label htmlFor="review-name" className="text-sm font-semibold">Nome da mostrare *</label><input id="review-name" name="nome" required minLength={2} maxLength={100} className="mt-2 w-full rounded-xl border border-input bg-[#f9e9bd] px-4 py-3" placeholder="Il tuo nome o nome del servizio" /></div>
              <fieldset><legend className="text-sm font-semibold">Valutazione *</legend><div className="mt-2 flex gap-2">{[1,2,3,4,5].map(n => <button key={n} type="button" onClick={() => setValutazione(n)} aria-label={`${n} stelle`} aria-pressed={valutazione === n} className="rounded-lg p-1 focus-visible:outline-2 focus-visible:outline-[#53634d]"><Star className={`h-7 w-7 ${n <= valutazione ? "fill-primary text-primary" : "text-primary"}`} /></button>)}</div></fieldset>
              <div><label htmlFor="review-text" className="text-sm font-semibold">La tua esperienza *</label><textarea id="review-text" name="testo" required minLength={20} maxLength={1200} rows={5} className="mt-2 w-full rounded-xl border border-input bg-background px-4 py-3" placeholder="Che cosa hai apprezzato? Cosa potremmo migliorare?" /></div>
              <p className="text-xs text-[#53634d]">La recensione sarà pubblicata immediatamente. Non inserire dati personali di altre persone.</p>
              <Button type="submit" disabled={sending} className="w-fit rounded-full bg-[#53634d] text-[#f9e9bd] hover:bg-[#53634d]/90">{sending ? "Invio in corso..." : "Invia recensione"}</Button>
            </form>}
          </div>
        )}
        {isError && <p className="mt-8 text-sm text-[#53634d]">Le recensioni non sono ancora disponibili.</p>}
        {!isError && recensioni.length === 0 && <div className="mt-9 rounded-3xl border border-dashed border-[#53634d]/30 p-8 text-center text-[#53634d]">Non ci sono ancora recensioni pubblicate. La tua potrebbe essere la prima!</div>}
        <div className="mt-9 grid w-full gap-5 md:grid-cols-2 lg:grid-cols-3">
          {recensioni.map(r => <article key={r.id} className="flex flex-col rounded-2xl border border-border/75 bg-background p-6 text-[#53634d]">
            <div className="flex gap-1" aria-label={`${r.valutazione} stelle su 5`}>{[1,2,3,4,5].map(n => <Star key={n} className={`h-4 w-4 ${n <= r.valutazione ? "fill-primary text-primary" : "text-primary/35"}`} />)}</div>
            <p className="mt-5 flex-1 whitespace-pre-line leading-relaxed text-[#53634d]">{r.testo}</p>
            <div className="mt-6 border-t border-border pt-4"><p className="font-semibold text-primary">{r.nome}</p><p className="text-xs text-[#53634d]">{r.ruolo === "servizio" ? "Servizio educativo" : "Educatore / operatore"}</p></div>
          </article>)}
        </div>
      </div>
    </section>
  );
}
