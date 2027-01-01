import konsultationRum from "@/assets/konsultation-rum.jpeg";
import seminarImg from "@/assets/seminar-spirituel.jpg";
import clairvoyantImg from "@/assets/clairvoyant-vejledning.jpg";
import foraeldreBarnImg from "@/assets/foraeldre-barn.jpg";
import tarotTraekningImg from "@/assets/tarot-traekning.jpg";
import gavekortImg from "@/assets/gavekort.jpg";

const featured = {
  title: "Find ind til din egen spiritualitet",
  themes: [
    {
      title: "Tarot-, orakel- og englekort",
      desc: "Et tema med fokus på at mærke din egen spiritualitet. I får en introduktion til tarot-, orakel- og englekort og arbejder med, hvordan kortene kan give indsigt og inspiration. Jeg giver clairvoyante budskaber, og der er tid til jeres spørgsmål undervejs.",
      icon: "✺",
    },
    {
      title: "Clairvoyance for en mindre gruppe",
      desc: "En nærværende clairvoyance for en mindre gruppe, hvor I hver især kan få personlige budskaber. Vi samles i trygge rammer med ro og tid til både fællesskabet og den enkeltes oplevelse.",
      icon: "✦",
    },
  ],
  duration: "Drikke og snacks inkluderet",
  price: "Fra 1200 kr.",
  icon: "✶",
  image: seminarImg,
  imageAlt: "Krystalkugle, tarotkort og levende lys i bløde varme toner",
};

const consultations = [
  {
    title: "Clairvoyant vejledning",
    desc: "En clairvoyancekonsultation har til hensigt at finde ind til den, du egentlig er inderst inde – så du kan leve et liv, hvor du er tættere på dit autentiske selv.\n\nHos mig får du en nærværende og ærlig clairvoyant vejledning. Jeg ser dig – din fortid, din nutid og de muligheder, der venter dig. Sammen kigger vi på det, du tumler med lige nu, og du går herfra med konkrete redskaber til selvudvikling, du kan bruge i din hverdag.\n\nDu er meget velkommen til at medbringe dine egne spørgsmål, så du får svar på netop det, der fylder hos dig, og kan gå videre med større klarhed og ro.\n\nDet er en tryg oplevelse, der kan sætte stærke følelser i gang – men du går ikke alene igennem det.\n\nKonsultationen foregår i rolige omgivelser ved personligt fremmøde i København Sv. – eller online via Messenger, hvis du bor længere væk.",
    clipCard: [
      "Klippekort: 3 konsultationer à 45 min. – 2500 kr.",
      "Klippekort: 3 konsultationer à 20 min. – 1300 kr.",
    ],
    duration: "45 minutter eller 20 minutter",
    price: "945 kr. / 500 kr.",
    pricingOptions: [
      { duration: "45 min.", price: "945 kr." },
      { duration: "20 min.", price: "500 kr." },
    ],
    group: false,
    icon: "✦",
    image: clairvoyantImg,
    imageAlt: "Hånd med klar krystal, lavendel og stearinlys i varme cremetoner",
  },
  {
    title: "Clairvoyant vejledning forældre-barn relation",
    desc: "Jeg stiller ind på dig og din relation til dit barn. Jeg kan se dit og dit barns unikke personlighed og derudfra kan jeg give dig helt specifikke redskaber, så I kan komme videre på en støttende måde.\n\nClairvoyancen foregår uden barnet til stede – det er dig, der er med, og jeg taler med dig alene.\n\nEn clairvoyant vejledning med særligt fokus på forældre-barn-relationen og familiens dynamik. Clairvoyancen kombineres med tips og erfaringer fra mange års arbejde med børnefamilier. Ofte er det de små, enkle justeringer, der skaber de største forandringer og en lettere hverdag for hele familien.\n\nBørn gør, hvad de kan med det, de har. Jeg kan se barnets oplevelse af sig selv, og hvordan der kan arbejdes med relationen, så I møder hinanden på en støttende måde.\n\nDu medbringer det tema eller den udfordring, der fylder, og vi kigger på det sammen med ét mål: at støtte jer bedst muligt.",
    clipCard: "Klippekort: 3 konsultationer à 45 min. – 2500 kr.",
    duration: "45 min.",
    price: "945 kr.",
    group: false,
    icon: "❋",
    image: foraeldreBarnImg,
    imageAlt: "Rose og hjerteformet sten på blødt cremestof – symbol på forældre-barn relation",
  },
  {
    title: "Tarotkort trækning",
    desc: "Jeg trækker et enkelt tarotkort for dig og sender et foto af kortet sammen med en personlig tolkning af det budskab, der følger med.\n\nJeg kan stille ind på dig lige nu, eller du kan søge svar om noget helt specifikt i dit liv, som du står og mangler klarhed om. Du bestemmer selv, hvad der føles rigtigt for dig.\n\nBesked og foto mailer jeg til dig, så du har det tæt ved hånden og kan vende tilbage, når du har brug for det.\n\nJeg bruger Rider Waite tarotkort fra serien 'Japanese Art Nouveau' – kort med dybe symboler, der inviterer til refleksion og indsigt.",
    duration: "Foto og tolkning sendes pr. mail",
    price: "200 kr.",
    group: false,
    icon: "✶",
    image: tarotTraekningImg,
    imageAlt: "Elegant tarotkort med art nouveau detaljer, lavendel og stearinlys i varme toner",
  },
  {
    title: "Gavekort",
    desc: "Jeg laver gavekort efter aftale – en anderledes gave med dybde og indsigt i livet.\n\nGiv en clairvoyant vejledning, en tarottrækning eller et andet forløb videre til én, du holder af. Det er en gave, der bliver hængende – en oplevelse af at blive set og mødt, med perspektiver der kan lyse vejen videre.\n\nSkriv til mig, så finder vi sammen frem til det, der passer bedst til modtageren.",
    duration: "Tilpasses efter aftale",
    price: "Efter aftale",
    group: false,
    icon: "❋",
    image: gavekortImg,
    imageAlt: "Elegant indpakket gave med lavendel og voksseglet brev i varme beige toner",
  },
];

const eventTicketUrl = "https://www.raskudvikling.dk/loeft-din-energi/";

const eventNote =
  "Jeg glæder mig meget til en smuk dag med dybde.";

const groupNote =
  "Jeg holder arrangementer for mindre grupper i København Sv. Afsæt gerne et par timer, så vi får god tid sammen.";

type Service = {
  title: string;
  desc: string;
  clipCard?: string | string[];
  duration?: string;
  price?: string;
  pricingOptions?: { duration: string; price: string }[];
  group: boolean;
  groupSize?: string;
  icon: string;
  image: string;
  imageAlt: string;
};

const ServiceCard = ({ s }: { s: Service }) => (
  <div
    key={s.title}
    className="group flex flex-col bg-card rounded-xl overflow-hidden border border-border hover:border-accent/40 transition-all duration-500 hover:shadow-lg hover:-translate-y-1"
  >
    <div className="aspect-[4/3] shrink-0 overflow-hidden">
      <img
        src={s.image}
        alt={s.imageAlt}
        loading="lazy"
        width={1024}
        height={768}
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
    </div>
    <div className="p-6 sm:p-8 flex flex-col flex-1">
      <div className="flex items-center justify-between mb-4">
        <span className="text-3xl text-accent block">{s.icon}</span>
      </div>
      <h3 className="font-heading text-xl font-semibold text-foreground mb-3">
        {s.title}
      </h3>
      <p className="font-body text-sm text-muted-foreground leading-relaxed mb-6 whitespace-pre-line">
        {s.desc}
      </p>
      {(s.duration || s.price) && (
        <div className="mt-auto pt-5 border-t border-border font-body text-sm leading-relaxed text-foreground" data-testid="consultation-pricing">
          <dl className="space-y-3">
            {(s.pricingOptions ?? [{ duration: s.duration, price: s.price }]).map((option) => (
              <div key={option.duration} className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-4">
                <dt>{option.duration}</dt>
                <dd className="font-semibold tabular-nums whitespace-nowrap">{option.price}</dd>
              </div>
            ))}
          </dl>
          {s.clipCard && (
            <div className="mt-5 pt-4 border-t border-border">
              <p className="font-semibold mb-3">Klippekort</p>
              <dl className="space-y-3">
                {(Array.isArray(s.clipCard) ? s.clipCard : [s.clipCard]).map((c) => {
                  const [details, price] = c.replace(/^Klippekort: /, "").split(" – ");
                  return (
                    <div key={c} className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-4">
                      <dt>{details}</dt>
                      <dd className="font-semibold tabular-nums whitespace-nowrap">{price}</dd>
                    </div>
                  );
                })}
              </dl>
            </div>
          )}
          {s.group && s.price && (
            <p className="text-muted-foreground mt-3">
              Prisen er for hele gruppen på {s.groupSize ?? "2-7 personer"}
            </p>
          )}
        </div>
      )}
    </div>
  </div>
);

const Services = () => {
  return (
    <section id="konsultationer" className="py-24 bg-gradient-warm scroll-mt-[120px]">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <p className="font-body text-sm tracking-[0.2em] uppercase text-accent mb-3">
            Jeg tilbyder
          </p>
          <h2 className="font-heading text-4xl md:text-5xl font-light text-foreground mb-4">
            Konsultationer & Events
          </h2>
          <div className="w-16 h-0.5 bg-accent mx-auto" />
        </div>

        <div className="text-center mb-10">
          <h3 className="font-heading text-2xl md:text-3xl font-light text-foreground">
            Konsultationer
          </h3>
          <div className="w-12 h-0.5 bg-accent mx-auto mt-3" />
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto mb-20">
          {consultations.map((s) => (
            <ServiceCard key={s.title} s={s} />
          ))}
        </div>

        <div className="text-center mb-10">
          <h3 className="font-heading text-2xl md:text-3xl font-light text-foreground">
            Events
          </h3>
          <div className="w-12 h-0.5 bg-accent mx-auto mt-3" />
        </div>

        <div id="event" className="max-w-4xl mx-auto mb-10 scroll-mt-[120px]">
          <div className="bg-card rounded-xl overflow-hidden border border-accent/40 shadow-md shadow-primary/10">
            <div className="p-8 md:p-10">
              <p className="font-body text-xs tracking-[0.2em] uppercase text-accent mb-3">
                Særligt arrangement
              </p>
              <h3 className="font-heading text-2xl md:text-3xl font-semibold text-foreground mb-4">
                En dag med ro og glæde – sammen med Iben Rask
              </h3>
              <p className="font-body text-sm md:text-base text-muted-foreground leading-relaxed mb-6 whitespace-pre-line">
                {"Sammen med Iben Rask inviterer jeg til et arrangement, der tager afsæt i ro og glæde – med drømmerejser og meditation som røde tråde.\n\nEn dag hvor vi finder ned i roen, mærker glæden og lader os føre med på en drømmerejse. Vi arbejder med meditation og nærvær, og jeg giver clairvoyant vejledning, så du går hjem med ro, glæde og ny retning.\n\nDer er et begrænset antal pladser."}
              </p>
              <div className="grid sm:grid-cols-3 gap-4 mb-8">
                <div className="bg-accent/10 border border-accent/30 rounded-xl px-4 py-4 text-center">
                  <p className="font-body text-[10px] uppercase tracking-[0.18em] text-muted-foreground mb-1">
                    Dato
                  </p>
                  <p className="font-heading text-base font-semibold text-foreground">
                    6. februar 2027
                  </p>
                </div>
                <div className="bg-accent/10 border border-accent/30 rounded-xl px-4 py-4 text-center">
                  <p className="font-body text-[10px] uppercase tracking-[0.18em] text-muted-foreground mb-1">
                    Sted
                  </p>
                  <p className="font-heading text-base font-semibold text-foreground">
                    Østerbro, København
                  </p>
                </div>
                <div className="bg-accent/10 border border-accent/30 rounded-xl px-4 py-4 text-center">
                  <p className="font-body text-[10px] uppercase tracking-[0.18em] text-muted-foreground mb-1">
                    Indhold
                  </p>
                  <p className="font-heading text-base font-semibold text-foreground">
                    Ro, glæde, drømmerejser &amp; meditation
                  </p>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5 pt-6 border-t border-border">
                <a
                  href={eventTicketUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-7 py-3.5 rounded-full font-body text-sm tracking-[0.12em] uppercase hover:bg-navy-light transition-colors duration-300"
                >
                  <span aria-hidden="true">✧</span>
                  Køb billet her
                </a>
                <p className="font-heading text-lg italic text-accent">
                  {eventNote}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-4xl mx-auto mb-6">
          <div className="group bg-card rounded-xl overflow-hidden border border-accent/30 hover:border-accent/50 transition-all duration-500 hover:shadow-lg hover:-translate-y-1">
            <div className="aspect-[16/9] overflow-hidden">
              <img
                src={featured.image}
                alt={featured.imageAlt}
                loading="lazy"
                width={1024}
                height={576}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div className="p-8 md:p-10">
              <div className="flex items-center justify-between mb-4">
                <span className="text-3xl text-accent block">{featured.icon}</span>
              </div>
              <h3 className="font-heading text-2xl md:text-3xl font-semibold text-foreground mb-3">
                {featured.title}
              </h3>
              <div className="grid sm:grid-cols-2 gap-4 mb-6">
                {featured.themes.map((t) => (
                  <div
                    key={t.title}
                    className="bg-accent/10 border border-accent/30 rounded-xl p-5"
                  >
                    <span className="text-2xl text-accent block mb-2">{t.icon}</span>
                    <h4 className="font-heading text-lg font-semibold text-foreground mb-2">
                      {t.title}
                    </h4>
                    <p className="font-body text-sm text-muted-foreground leading-relaxed">
                      {t.desc}
                    </p>
                  </div>
                ))}
              </div>
              <div className="flex items-center justify-between pt-4 border-t border-border">
                <span className="font-body text-xs text-muted-foreground tracking-wide">
                  {featured.duration}
                </span>
                <div className="text-right">
                  <span className="font-heading text-lg font-semibold text-accent">
                    {featured.price}
                  </span>
                  <p className="font-body text-[10px] text-muted-foreground mt-1">
                    Prisen afhænger af deltagerantal
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <p className="max-w-2xl mx-auto mt-12 text-center font-body text-sm text-muted-foreground leading-relaxed">
          {groupNote}
        </p>

        <div className="max-w-3xl mx-auto mt-16">
          <div className="overflow-hidden rounded-xl shadow-lg border border-border">
            <img
              src={konsultationRum}
              alt="Roligt konsultationsrum med lænestol, levende lys og blomster"
              loading="lazy"
              width={1466}
              height={1920}
              className="w-full h-auto object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
