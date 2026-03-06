"use client";

/* Placeholder link — styled as inline text link, will point to real URLs later */
function DocLink({ children }: { children: React.ReactNode }) {
  return (
    <button
      type="button"
      className="text-primary font-medium hover:underline cursor-pointer"
    >
      {children}
    </button>
  );
}

export default function OffersFullInformations() {
  return (
    <section className="w-full text-[14px] text-text-secondary leading-relaxed">
      <p>
        Consultez le document d&apos;information sur le produit d&apos;assurance (pour{" "}
        <DocLink>Rubis</DocLink>,{" "}
        <DocLink>Émeraude</DocLink> et{" "}
        <DocLink>Saphir</DocLink>)
        ainsi que les notices pour les exclusions et limitations détaillées (pour{" "}
        <DocLink>Rubis</DocLink>,{" "}
        <DocLink>Émeraude</DocLink> et{" "}
        <DocLink>Saphir</DocLink>).
      </p>
      <p className="mt-4">
        Nos prix évoluent avec l&apos;âge et changent au 1er janvier de chaque année.{" "}
        <DocLink>Voir la grille des prix.</DocLink>
      </p>
    </section>
  );
}
