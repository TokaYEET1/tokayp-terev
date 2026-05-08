"use client";
import { motion } from "framer-motion";
import { useState } from "react";

const fadeUp = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0 } };

const serviceCards = {
  th: ["Közös képviselet","Pénzügyi átláthatóság","Karbantartás szervezése","Közgyűlések támogatása","Hibabejelentések kezelése"],
  fm: ["Épületüzemeltetés","Műszaki karbantartás","Alvállalkozói koordináció","Költségoptimalizálás","Dokumentált üzemeltetés"],
};

const faqs = [
  ["Mikor érdemes társasházkezelőt váltani?", "Ha visszatérő átláthatósági, kommunikációs vagy műszaki hiányosságokat tapasztalnak, érdemes új, felelős partnert választani."],
  ["Miben más a műszaki szemléletű ingatlankezelés?", "Nem csak adminisztráció történik: előre tervezett karbantartással, hibamegelőzéssel és költségkontrollal dolgozunk."],
  ["Kérhető egyedi ajánlat?", "Igen, minden megbízásra személyre szabott ajánlatot készítünk az ingatlan és az elvárások alapján."],
  ["Facility szolgáltatásnál milyen létesítményeket vállal?", "Irodaházak, csarnokok, üzemek és más vállalati létesítmények üzemeltetését is ellátjuk."],
  ["Hogyan történik az első kapcsolatfelvétel?", "Telefonon vagy e-mailben egyeztetünk, majd rövid helyzetfelmérés után konkrét javaslatot adunk."],
];

export default function HomePage() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <main>
      <section className="relative overflow-hidden px-6 py-20 md:px-12 lg:px-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2">
          <motion.div initial="hidden" animate="show" variants={fadeUp} transition={{ duration: 0.6 }}>
            <p className="text-sm uppercase tracking-[0.2em] text-accent">Tokay Péter EV.</p>
            <h1 className="mt-4 text-4xl font-bold leading-tight md:text-5xl">Prémium ingatlankezelés mérnöki szemlélettel Győrben</h1>
            <p className="mt-5 max-w-xl text-slate-600">Átlátható, felelős és műszaki szemléletű ingatlankezelés társasházaknak és vállalati létesítményeknek.</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href="#kapcsolat" className="rounded-full bg-navy px-6 py-3 text-white shadow-soft hover:scale-[1.02] transition">Ajánlatot kérek</a>
              <a href="#szolgaltatasok" className="rounded-full border border-navy px-6 py-3 hover:bg-slate transition">Megnézem a szolgáltatásokat</a>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7 }} className="rounded-3xl bg-gradient-to-br from-navy to-[#152a5f] p-10 text-white shadow-soft">
            <div className="h-72 rounded-2xl border border-white/20 bg-white/10 p-6 backdrop-blur">
              <p className="text-sm text-white/80">Vizuál placeholder</p>
              <p className="mt-4 text-2xl font-semibold">Absztrakt épületüzemeltetési grafika / logóhely</p>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="px-6 pb-16 md:px-12 lg:px-20">
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2">
          {[ ["Társasházkezelés", "#tarsashaz"], ["Facility Management", "#facility"] ].map(([t, href]) => (
            <a key={t} href={href} className="group rounded-3xl border border-slate-200 bg-white p-8 shadow-soft transition hover:-translate-y-1 hover:shadow-xl">
              <h3 className="text-2xl font-semibold">{t}</h3>
              <p className="mt-2 text-slate-600">Strukturált, transzparens és költséghatékony megközelítés.</p>
              <p className="mt-6 text-accent">Részletek megtekintése →</p>
            </a>
          ))}
        </div>
      </section>

      <section id="szolgaltatasok" className="bg-slate px-6 py-16 md:px-12 lg:px-20">
        <div className="mx-auto max-w-7xl space-y-14">
          {[ ["tarsashaz","Társasházkezelés",serviceCards.th],["facility","Facility Management",serviceCards.fm] ].map(([id,title,cards]: any) => (
            <div id={id} key={id}>
              <h2 className="section-title">{title}</h2>
              <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {cards.map((card: string) => (
                  <motion.div key={card} whileHover={{ scale: 1.02 }} className="rounded-2xl bg-white p-5 shadow-soft">
                    <p className="font-semibold">{card}</p>
                    <p className="mt-2 text-sm text-slate-600">Részletes, dokumentált folyamatokkal és mérhető eredményekkel támogatjuk ezt a területet.</p>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 py-16 md:px-12 lg:px-20">
        <div className="mx-auto max-w-7xl grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="section-title">Rólunk</h2>
            <p className="section-subtitle">Tokay Péter precíz, felelősen gondolkodó szakemberként az átlátható működésre, a műszaki megelőzésre és a hosszú távon gazdaságos üzemeltetésre építi szolgáltatását.</p>
          </div>
          <div className="rounded-3xl bg-slate p-8 shadow-soft">Portré placeholder</div>
        </div>
      </section>

      <section className="bg-slate px-6 py-16 md:px-12 lg:px-20">
        <div className="mx-auto max-w-7xl">
          <h2 className="section-title">Referenciák és vélemények</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">{["Társasházi kezelés – Győr és környéke","Irodaházi üzemeltetés – placeholder","Ipari létesítmény karbantartás – placeholder"].map(x=> <div key={x} className="rounded-2xl bg-white p-5 shadow-soft">{x}</div>)}</div>
          <div className="mt-6 grid gap-4 md:grid-cols-3">{[1,2,3].map(i=> <div key={i} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-soft">„Kiemelkedően átlátható és gyors kommunikáció.” – Ügyfél {i}</div>)}</div>
        </div>
      </section>

      <section className="px-6 py-16 md:px-12 lg:px-20">
        <div className="mx-auto max-w-4xl">
          <h2 className="section-title">Gyakori kérdések</h2>
          <div className="mt-6 space-y-3">
            {faqs.map(([q,a],i)=>(<div key={q} className="rounded-2xl border border-slate-200 p-4">
              <button className="flex w-full justify-between text-left font-medium" onClick={()=>setOpen(open===i?null:i)}>{q}<span>{open===i?"−":"+"}</span></button>
              {open===i && <motion.p initial={{opacity:0,height:0}} animate={{opacity:1,height:"auto"}} className="mt-3 text-slate-600">{a}</motion.p>}
            </div>))}
          </div>
        </div>
      </section>

      <section id="kapcsolat" className="bg-navy px-6 py-16 text-white md:px-12 lg:px-20">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-2">
          <div>
            <h2 className="section-title text-white">Kapcsolat és ajánlatkérés</h2>
            <p className="mt-4 text-white/80">Telefon: <a href="tel:+36205810050" className="underline">+36 20 581 0050</a><br/>E-mail: <a href="mailto:invest.tokay@gmail.com" className="underline">invest.tokay@gmail.com</a><br/>Cím: 9024 Győr, Bodócs István utca 10</p>
          </div>
          <form className="grid gap-3 rounded-3xl bg-white/10 p-6 backdrop-blur">
            <input className="rounded-xl p-3 text-navy" placeholder="Név" />
            <input className="rounded-xl p-3 text-navy" placeholder="Telefonszám" />
            <input className="rounded-xl p-3 text-navy" placeholder="E-mail" />
            <select className="rounded-xl p-3 text-navy"><option>Társasházkezelés</option><option>Facility Management</option><option>Egyéb</option></select>
            <input className="rounded-xl p-3 text-navy" placeholder="Ingatlan típusa" />
            <textarea className="rounded-xl p-3 text-navy" rows={4} placeholder="Rövid üzenet" />
            <button className="rounded-xl bg-gold px-5 py-3 font-semibold text-navy">Küldés</button>
          </form>
        </div>
      </section>
    </main>
  );
}
