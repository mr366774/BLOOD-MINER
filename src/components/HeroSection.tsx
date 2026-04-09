import heroBanner from "@/assets/hero-banner.jpg";
import avatar from "@/assets/avatar.png";

const socialLinks = [
  {
    name: "YouTube",
    url: "https://www.youtube.com/@Bloodminer-org/featured",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.54 3.5 12 3.5 12 3.5s-7.54 0-9.38.55A3.02 3.02 0 0 0 .5 6.19 31.65 31.65 0 0 0 0 12a31.65 31.65 0 0 0 .5 5.81 3.02 3.02 0 0 0 2.12 2.14c1.84.55 9.38.55 9.38.55s7.54 0 9.38-.55a3.02 3.02 0 0 0 2.12-2.14A31.65 31.65 0 0 0 24 12a31.65 31.65 0 0 0-.5-5.81zM9.55 15.5V8.5L15.82 12l-6.27 3.5z" />
      </svg>
    ),
  },
  {
    name: "Facebook",
    url: "https://www.facebook.com/profile.php?id=61578171701132",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    ),
  },
  {
    name: "Instagram",
        url: "https://www.twitch.tv/?fbclid=IwZXh0bgNhZW0CMTAAYnJpZBExRGlwa2U0Y3RKUnBmYVhMdXNydGMGYXBwX2lkEDIyMjAzOTE3ODgyMDA4OTIAAR64oG3VXlT7zQVsidelvTlpfu9bvH-Qfv4ZF9j02o_kk_KoNINBrKvAKfejrQ_aem_18kQNpd5WZAJFgGjJdCKFQ",

    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
      </svg>
    ),
  },
  {
    name: "Discord",
    url: "https://discord.gg/k5cF4QHM?fbclid=IwZXh0bgNhZW0CMTAAYnJpZBExRGlwa2U0Y3RKUnBmYVhMdXNydGMGYXBwX2lkEDIyMjAzOTE3ODgyMDA4OTIAAR5KdGi7rKamNmAt0P5oH7T2sE-LorEQCs_Mx2r1sLy-lRzeiZZTw2UMJOz6uA_aem_mbkgZXyxpqsG0PdkMnGPJg",

    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
      </svg>
    ),
  },
];

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src={heroBanner}
          alt="Blood Miner Banner"
          className="w-full h-full object-cover opacity-40"
          width={1920}
          height={768}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/80 to-background" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 animate-[slide-up_0.8s_ease-out]">
        <div className="mb-6">
          <img
            src={avatar}
            alt="Blood Miner Avatar"
            className="w-32 h-32 rounded-full mx-auto border-2 border-primary box-glow"
            width={512}
            height={512}
          />
        </div>
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-wider text-glow text-primary uppercase mb-4">
          Blood Miner
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground font-body max-w-xl mx-auto mb-8">
          Gaming Content Creator • Blood Strike Specialist
        </p>

        {/* Social Links - Hexagon style */}
        <div className="flex justify-center gap-5 mb-10">
          {socialLinks.map((social, i) => (
            <a
              key={social.name}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              title={social.name}
              className="group relative w-16 h-16 md:w-20 md:h-20 flex items-center justify-center text-muted-foreground hover:text-primary transition-all duration-300 hover:scale-115"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              {/* Hexagon glow pulse on hover */}
              <div className="absolute inset-[-4px] opacity-0 group-hover:opacity-100 group-hover:animate-[hex-pulse_1.5s_ease-in-out_infinite] transition-opacity duration-300"
                style={{ clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)", background: "hsl(var(--primary) / 0.3)" }}
              />
              {/* Hexagon shape */}
              <div className="absolute inset-0 bg-card/80 border border-border group-hover:border-primary/60 transition-all duration-300"
                style={{ clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)" }}
              />
              <span className="relative z-10 scale-110 md:scale-125">{social.icon}</span>
            </a>
          ))}
        </div>

        {/* CTA */}
        <a
          href="https://www.youtube.com/@Bloodminer-org"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-3 rounded-lg font-display font-bold uppercase tracking-wider box-glow hover:brightness-125 transition-all"
        >
          Subscribe on YouTube
        </a>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-[float_2s_ease-in-out_infinite]">
        <div className="w-6 h-10 border-2 border-muted-foreground/40 rounded-full flex justify-center pt-2">
          <div className="w-1 h-2 bg-primary rounded-full animate-[pulse-glow_2s_ease-in-out_infinite]" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
