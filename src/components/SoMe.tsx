const SoMe = () => {
  return (
    <section id="some" className="py-24 bg-gradient-warm scroll-mt-[120px]">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <p className="font-body text-sm tracking-[0.2em] uppercase text-accent mb-3">
              Følg med
            </p>
            <h2 className="font-heading text-4xl md:text-5xl font-light text-foreground mb-4">
              SoMe
            </h2>
            <div className="w-16 h-0.5 bg-accent mx-auto mb-6" />
            <p className="font-body text-sm text-muted-foreground max-w-xl mx-auto leading-relaxed">
              Her deler jeg hverdagsnær spiritualitet, små giveaways og
              øvelser, der hjælper dig med at lytte til din egen sjæls behov.
              Bliv en del af fællesskabet – jeg glæder mig til at se dig.
            </p>
          </div>

          <div className="bg-card rounded-2xl border border-accent/30 shadow-sm px-8 py-10">
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://www.facebook.com/search/top?q=Clairvoyance%20Bliv%20set%20find%20ro%20og%20retning"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-w-44 items-center justify-center rounded-full border border-accent/40 bg-accent/10 px-7 py-3.5 font-body text-base font-medium text-foreground transition-colors duration-300 hover:border-accent hover:bg-accent/20 hover:text-accent"
              >
                Facebook
              </a>
              <a
                href="https://www.instagram.com/jane_spirituality.dk?igsh=ZGl0amNqZDVvdXQ1&utm_source=qr"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-w-44 items-center justify-center rounded-full border border-accent/40 bg-accent/10 px-7 py-3.5 font-body text-base font-medium text-foreground transition-colors duration-300 hover:border-accent hover:bg-accent/20 hover:text-accent"
              >
                Instagram
              </a>
              <a
                href="https://www.tiktok.com/@janej.clairvoyant"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-w-44 items-center justify-center rounded-full border border-accent/40 bg-accent/10 px-7 py-3.5 font-body text-base font-medium text-foreground transition-colors duration-300 hover:border-accent hover:bg-accent/20 hover:text-accent"
              >
                TikTok
              </a>
            </div>

            <p className="font-body text-sm text-muted-foreground text-center mt-8 leading-relaxed">
              Facebook-siden hedder{" "}
              <span className="font-semibold text-foreground">
                Clairvoyance. Bliv set, find ro og retning
              </span>{" "}
              – hvor jeg deler clairvoyance, inspiration og ledige tider.
            </p>

            <div
              className="flex items-center justify-center gap-3 text-gold-light/80 mt-8"
              aria-hidden="true"
            >
              <span className="text-lg">☽</span>
              <span className="text-sm">✧</span>
              <span className="text-lg">☼</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SoMe;
