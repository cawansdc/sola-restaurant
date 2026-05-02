import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Story from "@/components/Story";
import Menu from "@/components/Menu";
import Experience from "@/components/Experience";
import Reservations from "@/components/Reservations";

export default function HomePage() {
  return (
    <main>
      <Nav />
      <Hero />
      <Story />
      <Menu />
      <Experience />
      <Reservations />
      <footer className="py-14 px-6 border-t border-gold/10 text-center bg-charcoal">
        <p
          className="font-display italic text-xl mb-3"
          style={{ fontWeight: 300, color: "#C4B09A" }}
        >
          Sola
        </p>
        <p
          className="font-body text-[11px] tracking-[0.22em] font-light"
          style={{ color: "#A09276" }}
        >
          127 West 24th Street &middot; Chelsea &middot; New York, NY 10011
        </p>
        <p
          className="font-body text-[11px] tracking-[0.22em] font-light mt-1.5"
          style={{ color: "#A09276" }}
        >
          Tuesday &ndash; Saturday &middot; One seating at 7:00&nbsp;PM
        </p>
        <p
          className="font-body text-[10px] mt-8 tracking-wide"
          style={{ color: "#8A7A62" }}
        >
          &copy; 2026 Sola Restaurant. All rights reserved.
        </p>
      </footer>
    </main>
  );
}
