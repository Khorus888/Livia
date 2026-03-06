"use client";

export default function OffersFullInformations() {
  return (
    <section className="w-full text-[14px] text-text-secondary leading-relaxed">
      <p>
        Consultez le document d&apos;information sur le produit d&apos;assurance (pour{" "}
        <a href="#" className="text-primary font-medium hover:underline">Rubis</a>,{" "}
        <a href="#" className="text-primary font-medium hover:underline">Émeraude</a> et{" "}
        <a href="#" className="text-primary font-medium hover:underline">Saphir</a>)
        ainsi que les notices pour les exclusions et limitations détaillées (pour{" "}
        <a href="#" className="text-primary font-medium hover:underline">Rubis</a>,{" "}
        <a href="#" className="text-primary font-medium hover:underline">Émeraude</a> et{" "}
        <a href="#" className="text-primary font-medium hover:underline">Saphir</a>).
      </p>
      <p className="mt-4">
        Nos prix évoluent avec l&apos;âge et changent au 1er janvier de chaque année.{" "}
        <a href="#" className="text-primary font-medium hover:underline">
          Voir la grille des prix.
        </a>
      </p>
    </section>
  );
}
