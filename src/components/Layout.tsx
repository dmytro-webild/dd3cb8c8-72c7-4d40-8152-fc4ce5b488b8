import { Outlet } from "react-router-dom";
import NavbarGlassPlate from "@/components/navbars/NavbarGlassPlate";
import FooterNotchReveal from "@/components/sections/footer/FooterNotchReveal";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="lime" data-card="deep" data-pattern="grid">
      <header data-webild-section="Header">
        <NavbarGlassPlate
          brand="ESA"
          navItems={[
            {
              name: "L'Agence",
              href: "#about"
            },
            {
              name: "Lanceurs Ariane",
              href: "#platform"
            },
            {
              name: "Missions Scientifiques",
              href: "#pricing"
            },
            {
              name: "Indicateurs",
              href: "#work"
            }
          ]}
          primaryButton={{
            text: "Explorer les missions",
            href: "#pricing"
          }}
          secondaryButton={{
            text: "Nous contacter",
            href: "#contact"
          }}
        />
      </header>
      <main className="flex-grow" data-button="lime" data-card="deep" data-pattern="grid">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterNotchReveal
          brand="ESA"
          note="L'Agence Spatiale Européenne façonne le développement des capacités spatiales de l'Europe et garantit des retours scientifiques et technologiques pour tous les citoyens."
          columns={[
            {
              title: "Programmes",
              links: [
                {
                  text: "Lanceurs Ariane & Vega",
                  href: "#platform"
                },
                {
                  text: "Missions Scientifiques",
                  href: "#pricing"
                },
                {
                  text: "Indicateurs et Résultats",
                  href: "#work"
                }
              ]
            },
            {
              title: "Institution",
              links: [
                {
                  text: "À propos de l'ESA",
                  href: "#about"
                },
                {
                  text: "Orientations stratégiques",
                  href: "#faq-lime-accordion-1"
                },
                {
                  text: "Contact et carrières",
                  href: "#contact"
                }
              ]
            }
          ]}
          socials={[
            {
              text: "LinkedIn",
              href: "#"
            },
            {
              text: "YouTube",
              href: "#"
            },
            {
              text: "X",
              href: "#"
            }
          ]}
          copyright="© 2026 Agence Spatiale Européenne"
          legal="Mentions Légales, Politique de Confidentialité"
        />
      </footer>
    </div>
  );
}
