"use client";
import React, { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Select, SelectTrigger, SelectContent, SelectItem, SelectValue } from "@/components/ui/select";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { ChevronRight, CalendarDays, Globe, Download, GraduationCap, Filter, Search, BookOpen, CheckCircle, Star, Phone, Info, Languages, MapPin } from "lucide-react";

/**
 * UNDP Procurement Training — Website Mockup (v1)
 *
 * Notes
 * - Designed for English default with FR/ES toggles
 * - CTA targets: Enroll Now, Benefits of Procurement Training, Request Quote, Download Catalogue, Download Calendar
 * - Includes faceted catalogue, course detail template, and calendar preview
 * - Mobile-first, WCAG-friendly, Core Web Vitals-minded structure
 */

// ---- Fake data (sampled from catalogue) ----
const COURSES = [
  {
    id: "lvl2",
    title: "Introductory Certificate in Public Procurement — Level 2",
    level: "Level 2",
    modality: "Virtual or Face‑to‑Face",
    duration: "4 days",
    price: 1675,
    languages: ["EN", "FR", "ES"],
    tags: ["Certification", "CIPS"],
    summary:
      "Foundational UN & public procurement principles, planning, TORs, RFQ/ITB/RFP, evaluation, ethics.",
    url: "https://www.training.undp.dk/registration?itemId=Course%3A460",
    cta: "Enroll now",
  },
  {
    id: "lvl3",
    title: "Advanced Certificate in Public Procurement — Level 3",
    level: "Level 3",
    modality: "Virtual or Face‑to‑Face",
    duration: "5 days + 4 days self‑study",
    price: 1975,
    languages: ["EN", "FR", "ES"],
    tags: ["Certification", "CIPS", "Negotiation"],
    summary:
      "Advanced planning, market analysis, negotiation, financial analysis, contract development & management.",
    url: "https://www.training.undp.dk/registration",
    cta: "Enroll now",
  },
  {
    id: "lvl4",
    title: "Diploma in Strategic Public Procurement — Level 4",
    level: "Level 4",
    modality: "Virtual or Face‑to‑Face",
    duration: "5 days + 4 days self‑study",
    price: 2175,
    languages: ["EN", "FR", "ES"],
    tags: ["Certification", "CIPS", "Strategy"],
    summary:
      "Strategic procurement planning, commercial/legal considerations, high‑value contract management.",
    url: "https://www.training.undp.dk/registration?itemId=Course%3A665",
    cta: "Enroll now",
  },
  {
    id: "mcips",
    title: "Advanced Practitioner Programme — Levels 5 & 6 (MCIPS)",
    level: "Level 5/6",
    modality: "Fully Online",
    duration: "~18 months",
    price: 5975,
    languages: ["EN"],
    tags: ["Certification", "Leadership", "MCIPS"],
    summary:
      "Leadership, category & supplier management, sustainable procurement, capstone business project.",
    url: "https://www.training.undp.dk/registration",
    cta: "Enroll now",
  },
  {
    id: "csr",
    title: "Contract & Supplier Relations Management",
    level: "Short course",
    modality: "Virtual or Face‑to‑Face",
    duration: "3 days",
    price: 1475,
    languages: ["EN"],
    tags: ["Contracting", "Performance", "KPIs"],
    summary:
      "Supplier relationship strategies, performance monitoring, risk & dispute management, ethics.",
    url: "https://www.training.undp.dk/registration",
    cta: "Enroll now",
  },
  {
    id: "risk",
    title: "Risk Management in Contracting for Construction Services",
    level: "Short course",
    modality: "Virtual or Face‑to‑Face",
    duration: "3 days",
    price: 1475,
    languages: ["EN"],
    tags: ["Construction", "FIDIC", "Risk"],
    summary:
      "Project definition, risk planning, tendering & contract administration in construction.",
    url: "https://www.training.undp.dk/registration",
    cta: "Enroll now",
  },
];

const TRANSLATIONS = {
  EN: {
    nav: {
      catalogue: "Catalogue",
      calendar: "Calendar",
      tutors: "Tutors",
      about: "About",
      contact: "Contact",
      faq: "FAQ",
    },
    heroTitle: "Procurement training, done right.",
    heroSubtitle:
      "UNDP/CIPS‑accredited programmes from Level 2 to MCIPS, plus specialised short courses for public procurement professionals.",
    ctas: {
      enroll: "Enroll now",
      benefits: "Benefits of procurement training",
      quote: "Request quote",
      downloadCatalogue: "Download catalogue",
      downloadCalendar: "Download calendar",
    },
    filters: {
      search: "Search courses",
      level: "Level",
      modality: "Modality",
      language: "Language",
      sort: "Sort by",
    },
    labels: {
      featured: "Featured",
      certification: "CIPS Accredited",
      seats: "Limited seats",
      languages: "Languages",
    },
    footer: {
      rights: "© UNDP Procurement Training",
    },
  },
  FR: {
    nav: { catalogue: "Catalogue", calendar: "Calendrier", tutors: "Formateurs", about: "À propos", contact: "Contact", faq: "FAQ" },
    heroTitle: "Formations en achats publics, certifiées.",
    heroSubtitle:
      "Parcours UNDP/CIPS du Niveau 2 au MCIPS et modules spécialisés pour les professionnels de la commande publique.",
    ctas: {
      enroll: "S’inscrire",
      benefits: "Bénéfices de la formation en achats",
      quote: "Demander un devis",
      downloadCatalogue: "Télécharger le catalogue",
      downloadCalendar: "Télécharger le calendrier",
    },
    filters: { search: "Rechercher des cours", level: "Niveau", modality: "Modalité", language: "Langue", sort: "Trier par" },
    labels: { featured: "À la une", certification: "Accréditation CIPS", seats: "Places limitées", languages: "Langues" },
    footer: { rights: "© Formations achats du PNUD" },
  },
  ES: {
    nav: { catalogue: "Catálogo", calendar: "Calendario", tutors: "Formadores", about: "Acerca de", contact: "Contacto", faq: "Preguntas" },
    heroTitle: "Capacitación en adquisiciones públicas.",
    heroSubtitle:
      "Programas UNDP/CIPS del Nivel 2 al MCIPS y cursos cortos para profesionales del sector público.",
    ctas: {
      enroll: "Inscribirse",
      benefits: "Beneficios de la capacitación en compras",
      quote: "Solicitar cotización",
      downloadCatalogue: "Descargar catálogo",
      downloadCalendar: "Descargar calendario",
    },
    filters: { search: "Buscar cursos", level: "Nivel", modality: "Modalidad", language: "Idioma", sort: "Ordenar por" },
    labels: { featured: "Destacado", certification: "Acreditado por CIPS", seats: "Cupos limitados", languages: "Idiomas" },
    footer: { rights: "© Capacitación en adquisiciones del PNUD" },
  },
};

function Header({ lang, setLang, onNav }) {
  const t = TRANSLATIONS[lang];
  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur border-b">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-3">
        <GraduationCap className="w-7 h-7" aria-hidden />
        <div className="flex-1">
          <div className="text-xl font-semibold">UNDP Procurement Training</div>
          <p className="text-sm text-muted-foreground">UNDP / CIPS Accredited</p>
        </div>
        <nav className="hidden md:flex items-center gap-3">
          <Button variant="ghost" onClick={() => onNav("home")}>{t.nav.catalogue}</Button>
          <Button variant="ghost" onClick={() => onNav("calendar")}>{t.nav.calendar}</Button>
          <Button variant="ghost" onClick={() => onNav("about")}>{t.nav.about}</Button>
          <Button variant="ghost" onClick={() => onNav("tutors")}>{t.nav.tutors}</Button>
          <Button variant="outline" className="rounded-2xl" onClick={() => onNav("catalogue")}>{TRANSLATIONS[lang].ctas.enroll}</Button>
        </nav>
        <Select value={lang} onValueChange={setLang}>
          <SelectTrigger className="w-32"><Languages className="w-4 h-4 mr-2"/><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="EN">English</SelectItem>
            <SelectItem value="FR">Français</SelectItem>
            <SelectItem value="ES">Español</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </header>
  );
}

function Hero({ lang, onPrimary }) {
  const t = TRANSLATIONS[lang];
  return (
    <section className="bg-gradient-to-b from-slate-50 to-white border-b">
      <div className="max-w-7xl mx-auto px-4 py-12 grid md:grid-cols-2 gap-8 items-center">
        <div>
          <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-4">{t.heroTitle}</h1>
          <p className="text-lg text-muted-foreground mb-6">{t.heroSubtitle}</p>
          <div className="flex flex-wrap gap-3">
            <Button size="lg" onClick={onPrimary}>{t.ctas.enroll}</Button>
            <Button size="lg" variant="secondary" asChild>
              <a href="https://www.undp.org/procurement/procurement-training" target="_blank" rel="noreferrer">
                <Info className="w-4 h-4 mr-2" /> {t.ctas.benefits}
              </a>
            </Button>
            <Button variant="outline" asChild>
              <a href="https://www.undp.org/sites/g/files/zskgke326/files/2024-09/UNDP-Catalog-2025-v2.pdf" target="_blank" rel="noreferrer">
                <Download className="w-4 h-4 mr-2" /> {t.ctas.downloadCatalogue}
              </a>
            </Button>
            <Button variant="outline" asChild>
              <a href="https://www.undp.org/sites/g/files/zskgke326/files/2024-09/UNDP%20Calendar_2025-v4.pdf" target="_blank" rel="noreferrer">
                <CalendarDays className="w-4 h-4 mr-2" /> {t.ctas.downloadCalendar}
              </a>
            </Button>
          </div>
          <ul className="mt-6 grid grid-cols-2 gap-3 text-sm">
            <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4"/> WCAG 2.2 AA accessible</li>
            <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4"/> CIPS accreditation</li>
            <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4"/> English • Français • Español</li>
            <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4"/> Virtual & in‑person</li>
          </ul>
        </div>
        <div>
          <Card className="shadow-xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Filter className="w-4 h-4"/> Quick course finder</CardTitle>
            </CardHeader>
            <CardContent>
              <CatalogueFilters lang={lang} inline />
            </CardContent>
          </Card>
          <div className="mt-6 flex items-center gap-6">
            <div className="flex items-center gap-2"><Star className="w-4 h-4"/> 18k+ professionals certified</div>
            <div className="flex items-center gap-2"><Globe className="w-4 h-4"/> Global delivery</div>
          </div>
        </div>
      </div>
    </section>
  );
}

function CatalogueFilters({ lang, onFilterChange, inline = false }) {
  const t = TRANSLATIONS[lang];
  const [q, setQ] = useState("");
  const [level, setLevel] = useState("all");
  const [modality, setModality] = useState("all");
  const [language, setLanguage] = useState("all");
  const [sort, setSort] = useState("relevance");

  const apply = () => onFilterChange?.({ q, level, modality, language, sort });

  return (
    <div className={`grid ${inline ? "grid-cols-1 gap-3" : "grid-cols-1 md:grid-cols-6 gap-3"}`}>
      <div className={inline ? "" : "md:col-span-2"}>
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2"/>
          <Input aria-label={t.filters.search} placeholder={t.filters.search} className="pl-9" value={q} onChange={e=>setQ(e.target.value)} />
        </div>
      </div>
      <Select value={level} onValueChange={setLevel}>
        <SelectTrigger aria-label={t.filters.level}><SelectValue placeholder={t.filters.level} /></SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All levels</SelectItem>
          <SelectItem value="Level 2">Level 2</SelectItem>
          <SelectItem value="Level 3">Level 3</SelectItem>
          <SelectItem value="Level 4">Level 4</SelectItem>
          <SelectItem value="Level 5/6">Level 5/6 (MCIPS)</SelectItem>
          <SelectItem value="Short course">Short course</SelectItem>
        </SelectContent>
      </Select>
      <Select value={modality} onValueChange={setModality}>
        <SelectTrigger aria-label={t.filters.modality}><SelectValue placeholder={t.filters.modality} /></SelectTrigger>
        <SelectContent>
          <SelectItem value="all">Any modality</SelectItem>
          <SelectItem value="Virtual or Face‑to‑Face">Virtual or Face‑to‑Face</SelectItem>
          <SelectItem value="Fully Online">Fully Online</SelectItem>
        </SelectContent>
      </Select>
      <Select value={language} onValueChange={setLanguage}>
        <SelectTrigger aria-label={t.filters.language}><SelectValue placeholder={t.filters.language} /></SelectTrigger>
        <SelectContent>
          <SelectItem value="all">Any language</SelectItem>
          <SelectItem value="EN">English</SelectItem>
          <SelectItem value="FR">Français</SelectItem>
          <SelectItem value="ES">Español</SelectItem>
        </SelectContent>
      </Select>
      <Select value={sort} onValueChange={setSort}>
        <SelectTrigger aria-label={t.filters.sort}><SelectValue placeholder={t.filters.sort} /></SelectTrigger>
        <SelectContent>
          <SelectItem value="relevance">Relevance</SelectItem>
          <SelectItem value="priceAsc">Price (low → high)</SelectItem>
          <SelectItem value="priceDesc">Price (high → low)</SelectItem>
          <SelectItem value="duration">Duration</SelectItem>
        </SelectContent>
      </Select>
      <Button onClick={apply} className="justify-self-start">Apply</Button>
    </div>
  );
}

function CatalogueGrid({ filters }) {
  const items = useMemo(() => {
    let out = COURSES.filter(c =>
      (!filters?.q || c.title.toLowerCase().includes(filters.q.toLowerCase())) &&
      (filters?.level === "all" || c.level === filters.level) &&
      (filters?.modality === "all" || c.modality === filters.modality) &&
      (filters?.language === "all" || c.languages.includes(filters.language))
    );
    if (filters?.sort === "priceAsc") out = out.sort((a,b)=>a.price-b.price);
    if (filters?.sort === "priceDesc") out = out.sort((a,b)=>b.price-a.price);
    if (filters?.sort === "duration") out = out.sort((a,b)=> (a.duration.length)-(b.duration.length));
    return out;
  }, [filters]);

  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {items.map(c => (
        <Card key={c.id} className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <CardTitle className="text-lg leading-snug">{c.title}</CardTitle>
            <div className="flex flex-wrap gap-2 mt-2">
              <Badge variant="secondary">{c.level}</Badge>
              {c.tags.map(t => <Badge key={t}>{t}</Badge>)}
            </div>
          </CardHeader>
          <CardContent className="text-sm">
            <p className="min-h-16 text-muted-foreground">{c.summary}</p>
            <div className="mt-3 flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1"><BookOpen className="w-4 h-4"/>{c.modality}</span>
              <span className="inline-flex items-center gap-1"><MapPin className="w-4 h-4"/>{c.duration}</span>
              <span className="font-semibold">${c.price.toLocaleString()}</span>
            </div>
            <div className="mt-3 flex flex-wrap gap-2" aria-label="Languages">
              {c.languages.map(l => <Badge key={l} variant="outline">{l}</Badge>)}
            </div>
            <div className="mt-4 flex gap-2">
              <Button asChild className="flex-1"><a href={c.url} target="_blank" rel="noreferrer">{c.cta}</a></Button>
              <Button variant="secondary" asChild>
                <a href="#" onClick={(e)=>{e.preventDefault(); alert("Request quote — demo");}}>Request quote</a>
              </Button>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

function CourseDetailTemplate() {
  return (
    <article className="prose max-w-none">
      <h2>Course detail template</h2>
      <p>Use this layout for all course pages to keep consistency and SEO (schema.org <code>Course</code>/<code>Event</code>).</p>
      <Accordion type="single" collapsible className="mt-4">
        <AccordionItem value="overview">
          <AccordionTrigger>Overview</AccordionTrigger>
          <AccordionContent>
            <ul>
              <li>Who it’s for (target audience)</li>
              <li>Learning outcomes (3‑6 bullet points)</li>
              <li>Accreditation (CIPS)</li>
            </ul>
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="schedule">
          <AccordionTrigger>Upcoming dates</AccordionTrigger>
          <AccordionContent>
            <p>Embed calendar list filtered to this course (region, timezone, modality). Include a sticky <strong>Enroll now</strong> button.</p>
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="syllabus">
          <AccordionTrigger>Syllabus / modules</AccordionTrigger>
          <AccordionContent>
            <p>Module breakdown with hours, assessment, and certification pathway mapping.</p>
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="faq">
          <AccordionTrigger>FAQ & logistics</AccordionTrigger>
          <AccordionContent>
            <p>Delivery modality, language options, price, discounts, group bookings, payment options.</p>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </article>
  );
}

function BenefitsSection() {
  return (
    <section className="bg-slate-50 border-y">
      <div className="max-w-7xl mx-auto px-4 py-12 grid md:grid-cols-3 gap-6">
        <Card>
          <CardHeader><CardTitle>Career‑making credentials</CardTitle></CardHeader>
          <CardContent className="text-sm">CIPS‑accredited certifications (Levels 2‑6) recognised globally — aligned to public & UN procurement.</CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Practical, case‑based learning</CardTitle></CardHeader>
          <CardContent className="text-sm">Exercises, group discussions and real UN/public sector cases for immediate on‑the‑job impact.</CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Flexible delivery</CardTitle></CardHeader>
          <CardContent className="text-sm">Virtual, face‑to‑face and tailor‑made cohorts for teams and government partners.</CardContent>
        </Card>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t">
      <div className="max-w-7xl mx-auto px-4 py-10 grid md:grid-cols-4 gap-8 text-sm">
        <div>
          <div className="text-lg font-semibold">UNDP Procurement Training</div>
          <p>UN City, Marmorvej 51, 2100 Copenhagen</p>
          <p className="mt-2 flex items-center gap-2"><Phone className="w-4 h-4"/> +45 45 33 6000</p>
          <a className="underline" href="mailto:procurement.training@undp.org">procurement.training@undp.org</a>
        </div>
        <div>
          <div className="font-medium mb-2">Resources</div>
          <ul className="space-y-2">
            <li><a className="underline" href="https://www.undp.org/procurement/procurement-training" target="_blank" rel="noreferrer">Benefits of procurement training</a></li>
            <li><a className="underline" href="https://www.training.undp.dk/catalogue" target="_blank" rel="noreferrer">Course catalogue</a></li>
            <li><a className="underline" href="https://www.training.undp.dk/calendar" target="_blank" rel="noreferrer">Course calendar</a></li>
          </ul>
        </div>
        <div>
          <div className="font-medium mb-2">Policies</div>
          <ul className="space-y-2">
            <li><a className="underline" href="#">Privacy & GDPR</a></li>
            <li><a className="underline" href="#">Accessibility statement</a></li>
          </ul>
        </div>
        <div>
          <div className="font-medium mb-2">Social</div>
          <p>LinkedIn • X • YouTube</p>
        </div>
      </div>
      <div className="text-center text-xs text-muted-foreground py-4">© {new Date().getFullYear()} UNDP. All rights reserved.</div>
    </footer>
  );
}

export default function UNDPTrainingMock() {
  const [lang, setLang] = useState("EN");
  const [route, setRoute] = useState("home");
  const [filters, setFilters] = useState({ q: "", level: "all", modality: "all", language: "all", sort: "relevance" });

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Header lang={lang} setLang={setLang} onNav={(r)=>setRoute(r)} />

      {route === "home" && (
        <>
          <Hero lang={lang} onPrimary={() => setRoute("catalogue")} />
          <BenefitsSection />
          <section className="max-w-7xl mx-auto px-4 py-10">
            <h2 className="text-2xl font-semibold mb-4">Featured programmes</h2>
            <CatalogueGrid filters={filters} />
          </section>
        </>
      )}

      {route === "catalogue" && (
        <section className="max-w-7xl mx-auto px-4 py-10">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-semibold">{TRANSLATIONS[lang].nav.catalogue}</h2>
            <Button asChild>
              <a href="https://training.undp.dk/registration" target="_blank" rel="noreferrer"><ChevronRight className="w-4 h-4 mr-2"/> Go to registration</a>
            </Button>
          </div>
          <CatalogueFilters lang={lang} onFilterChange={setFilters} />
          <div className="mt-6">
            <CatalogueGrid filters={filters} />
          </div>
        </section>
      )}

      {route === "calendar" && (
        <section className="max-w-7xl mx-auto px-4 py-10">
          <h2 className="text-2xl font-semibold mb-2">Calendar</h2>
          <p className="text-sm text-muted-foreground mb-6">Link out to the live calendar and surface the next 6 dates by region/timezone.</p>
          <Card>
            <CardContent className="py-6">
              <div className="grid md:grid-cols-3 gap-4">
                <Card className="border-dashed"><CardHeader><CardTitle>Europe/Africa (UTC+1)</CardTitle></CardHeader><CardContent>Upcoming sessions…</CardContent></Card>
                <Card className="border-dashed"><CardHeader><CardTitle>Americas (UTC−5)</CardTitle></CardHeader><CardContent>Upcoming sessions…</CardContent></Card>
                <Card className="border-dashed"><CardHeader><CardTitle>East Asia (UTC+7)</CardTitle></CardHeader><CardContent>Upcoming sessions…</CardContent></Card>
              </div>
              <div className="mt-6">
                <Button asChild variant="outline"><a href="https://www.training.undp.dk/calendar" target="_blank" rel="noreferrer"><CalendarDays className="w-4 h-4 mr-2"/> View full calendar</a></Button>
              </div>
            </CardContent>
          </Card>
        </section>
      )}

      {route === "about" && (
        <section className="max-w-7xl mx-auto px-4 py-10">
          <h2 className="text-2xl font-semibold mb-4">About</h2>
          <p className="text-muted-foreground">UNDP offers specialised procurement training and certification to staff across the UN system, governments, NGOs and IFIs — recognised by CIPS.</p>
          <div className="mt-6"><CourseDetailTemplate /></div>
        </section>
      )}

      <Footer />

      {/* SEO: JSON‑LD schema for Course list (sample) */}
      <script type="application/ld+json" suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ItemList",
          itemListElement: COURSES.map((c, i) => ({
            "@type": "ListItem",
            position: i + 1,
            item: {
              "@type": "Course",
              name: c.title,
              description: c.summary,
              provider: { "@type": "Organization", name: "UNDP", sameAs: "https://www.training.undp.dk" },
            },
          })),
        }) }}
      />
    </div>
  );
}
