import avatar from "@/assets/avatar.png";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

const AboutSection = () => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section className="py-20 px-4 bg-card/50" id="about">
      <div
        ref={ref}
        className={`max-w-4xl mx-auto transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
      >
        <h2 className="text-3xl md:text-5xl font-bold text-center text-glow text-primary uppercase tracking-wider mb-12">
          About
        </h2>

        <div className="flex flex-col md:flex-row items-center gap-10">
          <img
            src={avatar}
            alt="Blood Miner"
            className="w-48 h-48 rounded-full border-2 border-primary box-glow flex-shrink-0"
            loading="lazy"
            width={512}
            height={512}
          />
          <div>
            <h3 className="text-2xl font-display font-bold text-foreground mb-4">
              @Bloodminer-org
            </h3>
            <p className="text-muted-foreground text-lg leading-relaxed mb-4">
              Welcome to <span className="text-primary font-semibold">BLOOD MINER</span> — your go-to channel for intense Blood Strike gameplay! From solo vs squad challenges to insane ranked matches, I bring you the best action-packed content from one of the hottest mobile shooters out there.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed mb-4">
              Every match is a battleground. Every moment is a chance to dominate. I push the limits of mobile gaming with aggressive plays, clutch moments, and strategies that keep enemies guessing. This isn't just gaming — it's war.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Whether it's weapon mastery breakdowns, epic montages, or high-kill gameplay — there's always fresh content dropping. Join the squad and let's conquer the battlefield together. 🔥
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
