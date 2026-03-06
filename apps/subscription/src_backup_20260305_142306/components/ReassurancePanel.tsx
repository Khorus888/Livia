"use client";

import { useState, ReactNode } from "react";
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
    <div className="bg-surface-card rounded-2xl border border-border overflow-hidden transition-all duration-300">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-surface-secondary transition-colors"
      >
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-primary-light text-primary flex items-center justify-center shrink-0">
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
          {items.map((item, i) => (
            <li key={i} className="flex gap-3.5">
              <div className="w-8 h-8 rounded-lg bg-primary-light text-primary flex items-center justify-center shrink-0 mt-0.5">
                {item.icon}
              </div>
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h4 className="text-[14px] font-bold text-text-primary">
                    {item.title}
                  </h4>
                  {item.badge && (
                    <span className="text-[11px] font-bold text-success bg-success-light px-2 py-0.5 rounded-md">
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

export default function ReassurancePanel() {
  return (
    <div className="w-full max-w-[420px] pt-4 space-y-5">
      {/* Titre principal */}
      <div>
        <h2 className="text-[22px] font-extrabold text-text-primary leading-tight tracking-tight">
          Livia l&apos;assurance pour les Kinés,
          <br />
          créé par des Kinés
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

      {/* Badge note */}
      <div className="flex items-center gap-2.5 bg-[#FFF9E5] border border-[#FFE898] px-4 py-2.5 rounded-2xl w-fit shadow-sm">
        <div className="flex text-[#F5B014] gap-0.5">
          {[...Array(5)].map((_, i) => (
            <Star key={i} size={15} fill="currentColor" strokeWidth={0} />
          ))}
        </div>
        <p className="text-[13px] text-text-primary font-medium">
          <span className="font-bold">4.9 / 5</span> par 6 000 kinés
        </p>
      </div>
    </div>
  );
}
