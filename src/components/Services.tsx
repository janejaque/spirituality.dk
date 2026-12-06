import konsultationRum from "@/assets/konsultation-rum.jpeg";
import seminarImg from "@/assets/seminar-spirituel.jpg";
import clairvoyantImg from "@/assets/clairvoyant-vejledning.jpg";
import foraeldreBarnImg from "@/assets/foraeldre-barn.jpg";
import tarotTraekningImg from "@/assets/tarot-traekning.jpg";
import orakelImg from "@/assets/orakel-englekort.jpg";
import gruppeImg from "@/assets/gruppe-veninder.jpg";
import drommeImg from "@/assets/drommerejse.jpg";
import intuitivImg from "@/assets/intuitiv-tegning.jpg";
import gavekortImg from "@/assets/gavekort.jpg";

const featured = {
  title: "Find ind til din egen spiritualitet",
  desc: "Et arrangement for dig, der gerne vil forstå den spirituelle verden bedre.\n\nJeg taler om sammenhænge og redskaber, der bruges til at komme i kontakt med det spirituelle, og hvor de forskellige elementer historisk trækker deres inspiration fra. Den spirituelle og alternative verden væver nemlig tråde ud i mange forskellige religioner og traditioner, og der findes ikke én enkelt vej – hvert menneske finder sin egen.\n\nDu kan stille alle de spørgsmål, du har på hjertet, og vi slutter af med en lille øvelse i, hvordan du skaber ro i dig selv, så du kan mærke din egen spiritualitet. Mærk roen og glæden indeni dig selv. Hvert menneskes vej ind i det er unik.\n\nDer vil være inspiration til alle sanser og der vil være mulighed for at dufte, smage, se og føle.\n\nAftenen foregår i trygge rammer, hvor alle sanser bruges, og du får en aften i selskab med venner. Afsæt gerne et par timer til en god sammenkomst.",
  duration: "Drikke og lidt snacks inkluderet",
  price: "1500 kr.",
  icon: "✶",
  image: seminarImg,
  imageAlt: "Krystalkugle, tarotkort og levende lys i bløde varme toner",
};

const consultations = [
  {
    title: "Clairvoyant vejledning",
    desc: "Hos mig får du en nærværende og ærlig clairvoyant vejledning. Jeg ser dig – din fortid, din nutid og de muligheder, der venter dig. Sammen kigger vi på det, du tumler med lige nu, og du går herfra med konkrete redskaber til selvudvikling, du kan bruge i din hverdag.\n\nDu er meget velkommen til at medbringe dine egne spørgsmål, så du får svar på netop det, der fylder hos dig, og kan gå videre med større klarhed og ro.\n\nDet er en tryg oplevelse, der kan sætte stærke følelser i gang – men du går ikke alene igennem det.\n\nKonsultationen foregår i rolige omgivelser ved personligt fremmøde i København Sv. – eller online via Messenger, hvis du bor længere væk.",
    clipCard: [
      "Klippekort: 3 konsultationer à 45 min. – 2500 kr.",
      "Klippekort: 3 konsultationer à 20 min. – 1300 kr.",
    ],
    duration: "45 minutter eller 20 minutter",
    price: "945 kr. / 500 kr.",
    group: false,
    icon: "✦",
    image: clairvoyantImg,
    imageAlt: "Hånd med klar krystal, lavendel og stearinlys i varme cremetoner",
  },
  {
    title: "Clairvoyant vejledning forældre-barn relation",
    desc: "Jeg stiller ind på dig og din relation til dit barn. Jeg kan se dit og dit barns unikke personlighed og derudfra kan jeg give dig helt specifikke redskaber, så I kan komme videre på en støttende måde.\n\nClairvoyancen foregår uden barnet til stede – det er dig, der er med, og jeg taler med dig alene.\n\nEn clairvoyant vejledning med særligt fokus på forældre-barn-relationen og familiens dynamik. Clairvoyancen kombineres med tips og erfaringer fra mange års arbejde med børnefamilier. Ofte er det de små, enkle justeringer, der skaber de største forandringer og en lettere hverdag for hele familien.\n\nBørn gør, hvad de kan med det, de har. Jeg kan se barnets oplevelse af sig selv, og hvordan der kan arbejdes med relationen, så I møder hinanden på en støttende måde.\n\nDu medbringer det tema eller den udfordring, der fylder, og vi kigger på det sammen med ét mål: at støtte jer bedst muligt.",
    clipCard: "Klippekort: 3 konsultationer à 45 min. – 2500 kr.",
    duration: "45 min",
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
    price: "149 kr.",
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

const events = [
  {
    title: "Tarot/orakel og englekort - en venindeaften",
    desc: "En aften for veninder med fokus på tarot-, orakel- og englekort.\n\n\nI får en introduktion til kortene og de måder, de kan bruges på, så I trygt kan lære den spirituelle verden at kende. Bagefter inviterer jeg jer til en let kropsafslapning, hvor I kan lade skuldrene falde og finde jeres indre ro. Når I er landet, trækker I hver især et englekort, og hvis det føles rigtigt, tuner jeg ind på hver enkelt af jer – så I får et personligt budskab med jer hjem.\n\n\nDer vil også være tid til, at jeg besvarer spørgsmål om den spirituelle verden.\n\n\nEn samhørig måde at dele oplevelsen på – sammen med veninder.",
    duration: "Drikke og lidt snacks inkluderet",
    price: "1000 kr.",
    group: true,
    icon: "✺",
    image: orakelImg,
    imageAlt: "Englekort lagt ud i vifte med fjer og tørrede blomster",
  },
  {
    title: "Clairvoyance for venindegruppe/polterabend",
    desc: "En nærværende clairvoyance for dig og dine veninder, hvor I hver især bliver set og mødt, præcis der hvor I er.\n\nVi samles i trygge rammer, og I får alle jeres helt egne, personlige budskaber med hjem – små vink fra universet, der kan lyse jeres vej videre.\n\nEventet kan kombineres med et par aktiviteter, hvor du arbejder med din egen spirituelle side, imens du venter på det bliver din tur til en personlig clairvoyance. Hyggeligt, sjovt og med dybde.\n\nEn oplevelse, der passer smukt til en venindeaften eller polterabend, hvor I både er sammen og hver for sig får noget helt unikt med jer.",
    duration: "Drikke med og uden alkohol samt snacks inkluderet",
    price: "1700 kr.",
    group: true,
    groupSize: "5-10 personer",
    icon: "✦",
    image: gruppeImg,
    imageAlt: "Hyggeligt bord med tekopper, tørrede blomster og levende lys til venindeaften",
  },
  {
    title: "Guidet meditation for begyndere",
    desc: "En guidet meditation for dig og dine veninder, der ønsker at finde ind til roen, styrke nærværet og lære grundteknikkerne i meditation. Vi starter med en let kropsafslapning, så I roligt kan lande i nuet og mærke jer selv.\n\n\nMeditationen er særligt velegnet til begyndere og fokuserer på åndedrættet, indre ro og nærvær. Bagefter tilbyder jeg gerne et clairvoyant budskab, hvis du/i ønsker det.\n\n\nDer er også tid til spørgsmål om den spirituelle verden efter meditation og clairvoyance.\n\n\nDer skal mindst være 2 deltagere og max 7.",
    duration: "Drikke og lidt snacks inkluderet",
    price: "150 kr. pr. person",
    group: false,
    icon: "❋",
    image: drommeImg,
    imageAlt: "Ametystkrystal og stearinlys på blødt cremetæppe – rolig meditationsstemning",
  },
  {
    title: "Intuitiv tegning / maling",
    desc: "Et kreativt forløb med intuitiv tegning eller maling, hvor du får lov at udtrykke dig frit. Vi går i dybden med det intuitive og giver det indre udtryk gennem farver og former, så du kan lære dig selv bedre at kende. Der er mulighed for et efterfølgende clairvoyant budskab, hvis I ønsker det.\n\nHvis du vælger clairvoyance-delen, er den meget ærlig og dybdegående, og den kan sætte stærke følelser i gang.",
    duration: "Drikke og lidt snacks inkluderet",
    price: "1200 kr.",
    group: true,
    icon: "✧",
    image: intuitivImg,
    imageAlt: "Akvarelpensler, palet og blødt farvet papir i varme jordtoner",
  },
];

const eventTicketUrl = "https://www.raskudvikling.dk/loeft-din-energi/";

const eventNote =
  "Jeg glæder mig meget til en smuk dag med dybde.";

const groupNote =
  "Jeg holder arrangementer for mindre grupper i København Sv. Afsæt gerne et par timer, så vi får god tid sammen. Priserne er vejledende – skriv til mig, så aftaler vi indhold og det nærmere, så det passer til jer.";

type Service = {
  title: string;
  desc: string;
  clipCard?: string | string[];
  duration?: string;
  price?: string;
  group: boolean;
  groupSize?: string;
  icon: string;
  image: string;
  imageAlt: string;
};

const ServiceCard = ({ s }: { s: Service }) => (
  <div
    key={s.title}
    className="group bg-card rounded-xl overflow-hidden border border-border hover:border-accent/40 transition-all duration-500 hover:shadow-lg hover:-translate-y-1"
  >
    <div className="aspect-[4/3] overflow-hidden">
      <img
        src={s.image}
        alt={s.imageAlt}
        loading="lazy"
        width={1024}
        height={768}
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
    </div>
    <div className="p-8">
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
        <div className="flex items-center justify-between pt-4 border-t border-border">
          {s.duration ? (
            <span className="font-body text-xs text-muted-foreground tracking-wide">
              {s.duration}
            </span>
          ) : (
            <span />
          )}
          <div className="text-right">
            {s.price && (
              <span className="font-heading text-lg font-semibold text-accent">
                {s.price}
              </span>
            )}
            {s.clipCard &&
              (Array.isArray(s.clipCard) ? s.clipCard : [s.clipCard]).map(
                (c) => (
                  <p
                    key={c}
                    className="font-heading text-sm font-semibold text-accent mt-1"
                  >
                    {c}
                  </p>
                )
              )}
            {s.group && s.price && (
              <p className="font-body text-[10px] text-muted-foreground mt-1">
                Prisen er for hele gruppen på {s.groupSize ?? "2-7 personer"}
              </p>
            )}
          </div>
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
              <p className="font-body text-sm md:text-base text-muted-foreground leading-relaxed mb-6 whitespace-pre-line">
                {featured.desc}
              </p>
              <div className="flex items-center justify-between pt-4 border-t border-border">
                <span className="font-body text-xs text-muted-foreground tracking-wide">
                  {featured.duration}
                </span>
                <div className="text-right">
                  <span className="font-heading text-lg font-semibold text-accent">
                    {featured.price}
                  </span>
                  <p className="font-body text-[10px] text-muted-foreground mt-1">
                    Prisen er for hele gruppen på 2-7 personer
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {events.map((s) => (
            <ServiceCard key={s.title} s={s} />
          ))}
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
