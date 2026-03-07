"use client";

import { memo, useState, ReactNode } from "react";
import {
  Users,
  Bot,
  Zap,
  ShieldCheck,
  Unlock,
  Handshake,
  Smartphone,
  MessageCircle,
  ChevronUp,
  Star,
  HelpCircle,
  Sparkles,
} from "lucide-react";

interface AccordionItem {
  icon: ReactNode;
  title: string;
  badge?: string;
  description: string;
}

interface AccordionSectionProps {
  icon: ReactNode;
  title: string;
  items: AccordionItem[];
  defaultOpen?: boolean;
}

function AccordionSection({
  icon,
  title,
  items,
  defaultOpen = false,
}: AccordionSectionProps) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="bg-surface-card rounded-card border border-border/60 overflow-hidden transition-all duration-300 shadow-card">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-surface-secondary transition-all duration-200"
      >
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 shape-squircle bg-primary-light text-primary flex items-center justify-center shrink-0">
            {icon}
          </div>
          <h3 className="text-[15px] font-bold text-text-primary">{title}</h3>
        </div>
        <ChevronUp
          size={18}
          className={`text-text-tertiary transition-transform duration-300 ${
            open ? "" : "rotate-180"
          }`}
        />
      </button>

      <div
        className={`transition-all duration-300 ease-out overflow-hidden ${
          open ? "max-h-[800px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <ul className="px-5 pb-5 space-y-5">
          {items.map((item) => (
            <li key={item.title} className="flex gap-3.5">
              <div className="w-9 h-9 rounded-[12px] bg-primary-light text-primary flex items-center justify-center shrink-0 mt-0.5">
                {item.icon}
              </div>
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h4 className="text-[14px] font-bold text-text-primary">
                    {item.title}
                  </h4>
                  {item.badge && (
                    <span className="text-[11px] font-bold text-success bg-success-light px-2.5 py-0.5 rounded-full">
                      {item.badge}
                    </span>
                  )}
                </div>
                <p className="text-[13px] text-text-secondary leading-relaxed mt-0.5">
                  {item.description}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

const whyLivia: AccordionItem[] = [
  {
    icon: <Handshake size={18} strokeWidth={1.5} />,
    title: "Créé par des kinés, pour des kinés",
    description:
      "Livia est né de la communauté Physio Learning. On connaît vos besoins car on vient de votre monde.",
  },
  {
    icon: <Users size={18} strokeWidth={1.5} />,
    title: "La force du collectif",
    description:
      "6 000 kinés ensemble, c'est un pouvoir de négociation unique. Plus nous grandissons, plus vos tarifs baissent.",
  },
  {
    icon: <Bot size={18} strokeWidth={1.5} />,
    title: "Une IA à votre service",
    description:
      "Posez vos questions sur votre contrat, comparez vos garanties, comprenez vos remboursements — réponse instantanée 24h/24.",
  },
  {
    icon: <ShieldCheck size={18} strokeWidth={1.5} />,
    title: "Loi Madelin intégrée",
    description:
      "Vos cotisations sont 100% déductibles de votre revenu imposable en tant que TNS. On gère la paperasse pour vous.",
  },
  {
    icon: <Unlock size={18} strokeWidth={1.5} />,
    title: "Résiliable à tout moment",
    description:
      "Après 1 an, vous êtes libre. Pas de piège, pas d'engagement caché.",
  },
];

const services: AccordionItem[] = [
  {
    icon: <Users size={18} strokeWidth={1.5} />,
    title: "La communauté Livia",
    badge: "6 000 kinés",
    description:
      "6 000 kinésithérapeutes qui négocient ensemble. Résultat : des tarifs que vous ne trouverez jamais en individuel.",
  },
  {
    icon: <Bot size={18} strokeWidth={1.5} />,
    title: "IA contractuelle instantanée",
    badge: "Instantané",
    description:
      "\"Est-ce que ma couronne est remboursée ?\" — posez n'importe quelle question, notre IA vous répond en clair, 24h/24.",
  },
  {
    icon: <Smartphone size={18} strokeWidth={1.5} />,
    title: "Tout centralisé sur l'app",
    badge: "Gratuit",
    description:
      "Remboursements en temps réel, carte de tiers payant digitale, suivi de dépenses, contenu Physio Learning — tout au même endroit.",
  },
  {
    icon: <Zap size={18} strokeWidth={1.5} />,
    title: "Remboursement express",
    badge: "48h",
    description:
      "48h en moyenne pour recevoir vos remboursements directement sur votre compte. Pas de papier, pas d'attente.",
  },
  {
    icon: <MessageCircle size={18} strokeWidth={1.5} />,
    title: "Conseiller dédié kinés",
    badge: "7j/7",
    description:
      "Une vraie équipe qui comprend votre métier. Pas un call center générique — de vrais experts santé pro.",
  },
];

function ReassurancePanel() {
  return (
    <div className="w-full max-w-[420px] pt-4 space-y-5">
      {/* Titre principal — more expressive */}
      <div>
        <h2 className="text-[24px] font-extrabold text-text-primary leading-tight tracking-tight">
          Livia l&apos;assurance pour les Kinés,
          <br />
          <span className="text-primary">créé par des Kinés</span>
        </h2>
      </div>

      <AccordionSection
        icon={<HelpCircle size={18} strokeWidth={1.5} />}
        title="Pourquoi Livia est différent ?"
        items={whyLivia}
        defaultOpen={false}
      />

      <AccordionSection
        icon={<Sparkles size={18} strokeWidth={1.5} />}
        title="Découvrir nos services exclusifs"
        items={services}
      />

      {/* Badge note — M3 Expressive tonal container */}
      <div className="flex items-center gap-3 bg-surface-card border border-border/60 px-5 py-3.5 rounded-card w-fit shadow-card">
        <div className="flex text-[var(--color-star)] gap-0.5">
          {[...Array(5)].map((_, idx) => (
            <Star key={`star-${idx}`} size={16} fill="currentColor" strokeWidth={0} />
          ))}
        </div>
        <p className="text-[13px] text-text-primary font-medium">
          <span className="font-bold text-[15px]">4.9 / 5</span>
          <span className="text-text-secondary ml-1">par 6 000 kinés</span>
        </p>
      </div>
    </div>
  );
}

export default memo(ReassurancePanel);
