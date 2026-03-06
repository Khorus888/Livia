import { type LucideIcon } from "lucide-react";
import { FileText, Shield, CreditCard, Info } from "lucide-react";

/* ══════════════════════════════════════════════
   Données des documents contractuels.
   4 documents réalistes pour la signature Livia.
   ══════════════════════════════════════════════ */

export interface ContractDocument {
  id: string;
  title: string;
  icon: LucideIcon;
  /** 2-3 bullet points résumant les points clés */
  summaryPoints: string[];
  /** Texte de la checkbox d'acceptation */
  acceptLabel: string;
  sections: DocumentSection[];
}

export interface DocumentSection {
  heading: string;
  paragraphs: string[];
}

/* ── Builder : injecte les infos personnalisées ── */
interface ContractParams {
  firstName: string;
  lastName: string;
  offerName: string;
  priceMonthly: number;
  startDate: string;
  siret: string;
  iban: string;
  address: string;
  cancelCurrentContract: boolean;
}

export function buildContractDocuments(p: ContractParams): ContractDocument[] {
  const maskedIban = p.iban
    ? p.iban.slice(0, 4) + " •••• •••• •••• " + p.iban.slice(-4)
    : "FR76 •••• •••• •••• •••• ••XX";

  return [
    /* ═══════ 1. CONDITIONS PARTICULIÈRES ═══════ */
    {
      id: "conditions-particulieres",
      title: "Conditions Particulières",
      icon: FileText,
      summaryPoints: [
        `Contrat ${p.offerName} pour ${p.firstName} ${p.lastName}`,
        `Cotisation mensuelle : ${p.priceMonthly},00 € / mois`,
        `Date d'effet : ${p.startDate || "1er du mois prochain"}`,
      ],
      acceptLabel: "J'ai lu et j'accepte les conditions particulières de mon contrat.",
      sections: [
        {
          heading: "Objet du contrat",
          paragraphs: [
            `Le présent contrat a pour objet de définir les conditions particulières de la couverture santé complémentaire souscrite par ${p.firstName} ${p.lastName} (ci-après « l'Assuré ») auprès de Livia Mutuelle, organisme assureur régi par le Code de la Mutualité.`,
            `Le contrat est conclu dans le cadre de l'offre ${p.offerName}, dont les garanties sont détaillées dans la notice d'information et le tableau de garanties ci-annexés.`,
          ],
        },
        {
          heading: "Identification de l'Assuré",
          paragraphs: [
            `Nom et prénom : ${p.firstName} ${p.lastName}`,
            `SIRET : ${p.siret || "Non renseigné"}`,
            `Adresse : ${p.address || "Non renseignée"}`,
            `Statut : Travailleur Non-Salarié (TNS) — Profession libérale de santé`,
          ],
        },
        {
          heading: "Garanties souscrites",
          paragraphs: [
            `L'Assuré bénéficie des garanties prévues par l'offre ${p.offerName}, incluant la prise en charge des frais de santé au-delà du remboursement de la Sécurité sociale, selon les taux et plafonds définis dans le tableau de garanties.`,
            "Les garanties couvrent notamment : les consultations médicales et spécialisées, les soins dentaires (y compris prothèses et orthodontie), les frais d'optique (montures, verres, lentilles), l'hospitalisation (frais de séjour, chambre particulière, forfait hospitalier), la médecine douce et les actes de prévention.",
            "Les garanties s'appliquent sur le territoire français métropolitain et dans les départements et régions d'outre-mer (DROM). Une extension de garantie pour les soins à l'étranger est prévue dans les conditions générales.",
          ],
        },
        {
          heading: "Cotisation mensuelle",
          paragraphs: [
            `Le montant de la cotisation mensuelle est fixé à ${p.priceMonthly},00 € TTC, payable par prélèvement automatique le 1er jour ouvré de chaque mois.`,
            "Ce montant est susceptible d'être révisé annuellement au 1er janvier de chaque année, en fonction de l'évolution des dépenses de santé et de la réglementation en vigueur. Toute modification sera notifiée à l'Assuré au moins deux mois avant sa prise d'effet.",
          ],
        },
        {
          heading: "Date d'effet et durée",
          paragraphs: [
            `Le contrat prend effet le ${p.startDate || "1er du mois suivant la signature"}.`,
            "Le contrat est conclu pour une durée d'un an, renouvelable par tacite reconduction. L'Assuré peut résilier le contrat à tout moment après la première année d'adhésion, sans frais ni pénalités, avec un préavis d'un mois.",
            "Conformément à la loi n° 2019-733 du 14 juillet 2019, l'Assuré dispose d'un droit de résiliation infra-annuelle après les 12 premiers mois d'adhésion.",
          ],
        },
        ...(p.cancelCurrentContract
          ? [
              {
                heading: "Résiliation du contrat précédent",
                paragraphs: [
                  "L'Assuré mandate expressément Livia Mutuelle pour effectuer en son nom et pour son compte les démarches de résiliation de son contrat de complémentaire santé en cours auprès de son organisme actuel.",
                  "Livia Mutuelle procédera à l'envoi de la lettre de résiliation par lettre recommandée avec accusé de réception, dans les délais légaux requis. L'Assuré sera informé de l'avancement de la procédure via son espace personnel.",
                ],
              },
            ]
          : []),
        {
          heading: "Délai de renonciation",
          paragraphs: [
            "Conformément à l'article L.221-18 du Code de la mutualité, l'Assuré dispose d'un délai de quatorze (14) jours calendaires à compter de la date de signature pour renoncer au présent contrat, par lettre recommandée avec accusé de réception adressée au siège de Livia Mutuelle.",
          ],
        },
      ],
    },

    /* ═══════ 2. CONDITIONS GÉNÉRALES ═══════ */
    {
      id: "conditions-generales",
      title: "Conditions Générales",
      icon: Shield,
      summaryPoints: [
        "Garanties, exclusions et délais de carence détaillés",
        "Résiliation possible à tout moment après 12 mois",
        "Protection des données conforme au RGPD",
      ],
      acceptLabel: "J'ai lu et j'accepte les conditions générales du contrat Livia.",
      sections: [
        {
          heading: "Article 1 — Objet",
          paragraphs: [
            "Les présentes conditions générales définissent les droits et obligations réciproques de Livia Mutuelle et de ses adhérents dans le cadre des contrats de complémentaire santé individuels destinés aux travailleurs non-salariés.",
          ],
        },
        {
          heading: "Article 2 — Adhésion",
          paragraphs: [
            "L'adhésion est ouverte à toute personne physique majeure, résidant en France métropolitaine ou dans les DROM, exerçant une activité professionnelle non salariée et relevant du régime de la Sécurité sociale des indépendants.",
            "L'adhésion prend effet à la date indiquée aux conditions particulières, sous réserve du paiement de la première cotisation.",
          ],
        },
        {
          heading: "Article 3 — Bénéficiaires",
          paragraphs: [
            "Les garanties bénéficient à l'adhérent et, le cas échéant, à ses ayants droit : conjoint, partenaire lié par un PACS, concubin notoire, et enfants à charge de moins de 25 ans poursuivant leurs études ou en situation de handicap.",
            "L'ajout ou la suppression de bénéficiaires peut être effectué à tout moment via l'espace personnel de l'adhérent. La modification prend effet le 1er jour du mois suivant la demande.",
          ],
        },
        {
          heading: "Article 4 — Étendue des garanties",
          paragraphs: [
            "Les garanties s'appliquent aux frais de santé engagés par l'assuré et ses bénéficiaires, dans la mesure où ces frais ont été préalablement pris en charge, même partiellement, par le régime obligatoire d'assurance maladie.",
            "Les remboursements sont calculés sur la base du tarif de convention de la Sécurité sociale (BRSS) ou du tarif de responsabilité, selon les taux et plafonds définis dans le tableau de garanties annexé aux conditions particulières.",
            "Pour les actes hors nomenclature et non pris en charge par la Sécurité sociale, les garanties s'appliquent dans les limites et conditions prévues au tableau de garanties, sous réserve d'une prescription médicale.",
          ],
        },
        {
          heading: "Article 5 — Exclusions",
          paragraphs: [
            "Sont exclus de la garantie : les actes et traitements à visée esthétique non pris en charge par la Sécurité sociale, les cures thermales non prescrites, les frais liés à la pratique de sports dangereux sauf option spécifique, les actes réalisés hors du territoire couvert sans autorisation préalable.",
            "Ne sont pas non plus couverts : les conséquences d'actes intentionnels de l'assuré, les traitements expérimentaux non agréés, les dépassements d'honoraires au-delà des plafonds contractuels, et les frais résultant d'événements de guerre ou de catastrophes nucléaires.",
          ],
        },
        {
          heading: "Article 6 — Délais de carence",
          paragraphs: [
            "Aucun délai de carence n'est appliqué pour les garanties de soins courants, consultations et pharmacie.",
            "Un délai de carence de trois (3) mois s'applique pour les garanties dentaires (prothèses, orthodontie, implantologie) et optiques. Ce délai court à compter de la date d'effet du contrat.",
            "Le délai de carence ne s'applique pas en cas de transfert depuis un contrat antérieur avec des garanties équivalentes, sous réserve de justification.",
          ],
        },
        {
          heading: "Article 7 — Remboursements",
          paragraphs: [
            "Les remboursements sont effectués par virement bancaire sur le compte désigné par l'adhérent, dans un délai de 48 heures ouvrées suivant la réception du décompte de la Sécurité sociale via le dispositif de télétransmission NOEMIE.",
            "En l'absence de télétransmission, l'adhérent peut transmettre ses demandes de remboursement via son espace personnel ou l'application mobile Livia.",
          ],
        },
        {
          heading: "Article 8 — Cotisations",
          paragraphs: [
            "Les cotisations sont dues mensuellement et payables d'avance. Le paiement s'effectue exclusivement par prélèvement SEPA sur le compte bancaire désigné aux conditions particulières.",
            "En cas de non-paiement d'une cotisation dans les dix (10) jours suivant son échéance, Livia Mutuelle adresse une mise en demeure par lettre recommandée. À défaut de régularisation dans les quarante (40) jours suivant cette mise en demeure, les garanties sont suspendues.",
          ],
        },
        {
          heading: "Article 9 — Résiliation",
          paragraphs: [
            "L'adhérent peut résilier son contrat à tout moment après les 12 premiers mois d'adhésion, sans frais ni pénalités, par lettre recommandée, par déclaration au siège de la mutuelle, ou via son espace personnel. La résiliation prend effet un mois après réception de la demande.",
            "Livia Mutuelle se réserve le droit de résilier le contrat en cas de non-paiement des cotisations, de fausse déclaration intentionnelle, ou de fraude avérée.",
          ],
        },
        {
          heading: "Article 10 — Protection des données personnelles",
          paragraphs: [
            "Livia Mutuelle s'engage à traiter les données personnelles de ses adhérents conformément au Règlement Général sur la Protection des Données (RGPD) et à la loi Informatique et Libertés. Les données sont collectées aux seules fins de gestion du contrat, de traitement des remboursements et de communication avec l'adhérent.",
            "L'adhérent dispose d'un droit d'accès, de rectification, d'effacement, de limitation du traitement, de portabilité et d'opposition. Ces droits peuvent être exercés auprès du Délégué à la Protection des Données à l'adresse dpo@livia-mutuelle.fr.",
          ],
        },
        {
          heading: "Article 11 — Réclamations et médiation",
          paragraphs: [
            "Toute réclamation peut être adressée au service client de Livia Mutuelle par courrier, par email à reclamations@livia-mutuelle.fr, ou via l'espace personnel.",
            "En cas de désaccord persistant, l'adhérent peut saisir le Médiateur de la Mutualité Française, dont les coordonnées figurent dans la notice d'information.",
          ],
        },
        {
          heading: "Article 12 — Loi applicable",
          paragraphs: [
            "Le présent contrat est soumis aux dispositions du Code de la mutualité et au droit français. Tout litige non résolu à l'amiable relève de la compétence des tribunaux français.",
          ],
        },
      ],
    },

    /* ═══════ 3. MANDAT DE PRÉLÈVEMENT SEPA ═══════ */
    {
      id: "mandat-sepa",
      title: "Mandat de Prélèvement",
      icon: CreditCard,
      summaryPoints: [
        `IBAN : ${maskedIban}`,
        "Prélèvement mensuel automatique le 1er jour ouvré",
        "Révocable à tout moment depuis votre espace",
      ],
      acceptLabel: "J'autorise Livia à effectuer des prélèvements SEPA sur mon compte bancaire.",
      sections: [
        {
          heading: "Mandat de Prélèvement SEPA",
          paragraphs: [
            "En signant ce formulaire de mandat, vous autorisez Livia Mutuelle (ICS : FR72ZZZ123456) à envoyer des instructions à votre banque pour débiter votre compte, et votre banque à débiter votre compte conformément aux instructions de Livia Mutuelle.",
          ],
        },
        {
          heading: "Informations sur le créancier",
          paragraphs: [
            "Nom du créancier : Livia Mutuelle",
            "Adresse : 42 avenue des Champs-Élysées, 75008 Paris",
            "Identifiant Créancier SEPA (ICS) : FR72ZZZ123456",
            "Référence Unique du Mandat (RUM) : sera communiquée par courrier",
          ],
        },
        {
          heading: "Informations sur le débiteur",
          paragraphs: [
            `Nom : ${p.firstName} ${p.lastName}`,
            `IBAN : ${maskedIban}`,
            "Type de paiement : Récurrent — Prélèvement mensuel",
          ],
        },
        {
          heading: "Conditions",
          paragraphs: [
            "Vous bénéficiez d'un droit à remboursement par votre banque selon les conditions décrites dans la convention que vous avez passée avec elle. Toute demande de remboursement doit être présentée dans les 8 semaines suivant la date de débit de votre compte pour un prélèvement autorisé, et dans les 13 mois pour un prélèvement non autorisé.",
            "Vos droits concernant le présent mandat sont expliqués dans un document que vous pouvez obtenir auprès de votre banque.",
            "Livia Mutuelle vous informera au moins 14 jours calendaires avant chaque prélèvement du montant à débiter et de la date du prélèvement.",
          ],
        },
        {
          heading: "Modification et révocation",
          paragraphs: [
            "Vous pouvez modifier ou révoquer ce mandat à tout moment en contactant Livia Mutuelle par courrier recommandé ou via votre espace personnel. La révocation prend effet dans un délai d'un mois.",
          ],
        },
      ],
    },

    /* ═══════ 4. NOTICE D'INFORMATION ═══════ */
    {
      id: "notice-information",
      title: "Notice d'Information",
      icon: Info,
      summaryPoints: [
        "Droit de renonciation de 14 jours après signature",
        "Carte de tiers payant envoyée sous 15 jours",
        "Remboursements sous 48h via télétransmission NOEMIE",
      ],
      acceptLabel: "J'ai pris connaissance de la notice d'information.",
      sections: [
        {
          heading: "Présentation de l'organisme",
          paragraphs: [
            "Livia Mutuelle est un organisme mutualiste régi par les dispositions du Livre II du Code de la mutualité, immatriculé au registre national des mutuelles sous le numéro SIREN 987 654 321.",
            "Siège social : 42 avenue des Champs-Élysées, 75008 Paris. Livia Mutuelle est soumise au contrôle de l'Autorité de Contrôle Prudentiel et de Résolution (ACPR), 4 Place de Budapest, 75436 Paris Cedex 09.",
          ],
        },
        {
          heading: "Vos droits",
          paragraphs: [
            "Droit de renonciation : Vous disposez d'un délai de 14 jours calendaires à compter de la date de souscription pour renoncer au contrat, sans frais ni pénalités. La renonciation s'effectue par lettre recommandée avec accusé de réception.",
            "Droit de résiliation : Après les 12 premiers mois, vous pouvez résilier à tout moment avec un préavis d'un mois. La résiliation peut être demandée par courrier, en ligne, ou auprès de votre nouvel organisme complémentaire (portabilité).",
            "Droit à l'information : Vous recevrez chaque année un relevé de vos prestations et un avis d'échéance détaillant le montant de vos cotisations.",
          ],
        },
        {
          heading: "Tableau de garanties",
          paragraphs: [
            `Votre contrat ${p.offerName} inclut les garanties détaillées dans le tableau de garanties consultable dans votre espace personnel et joint en annexe aux conditions particulières.`,
            "Les garanties respectent les planchers du contrat responsable et solidaire, conformément aux articles L.871-1 et R.871-1 du Code de la sécurité sociale.",
          ],
        },
        {
          heading: "Remboursements et tiers payant",
          paragraphs: [
            "Vous bénéficiez du tiers payant auprès des professionnels de santé conventionnés. Une carte de tiers payant vous sera envoyée par courrier dans les 15 jours suivant la date d'effet de votre contrat. Une version dématérialisée est disponible immédiatement dans votre application Livia.",
            "Les remboursements complémentaires sont effectués sous 48h ouvrées grâce au dispositif de télétransmission NOEMIE.",
          ],
        },
        {
          heading: "Réclamations",
          paragraphs: [
            "Pour toute réclamation, vous pouvez contacter notre service client par email à contact@livia-mutuelle.fr, par téléphone au 01 23 45 67 89 (du lundi au vendredi, de 9h à 18h), ou par courrier.",
            "Si vous n'êtes pas satisfait de la réponse apportée, vous pouvez saisir le Médiateur de la Mutualité Française : FNMF — Service Médiation, 255 rue de Vaugirard, 75719 Paris Cedex 15.",
          ],
        },
        {
          heading: "Prescription",
          paragraphs: [
            "Conformément à l'article L.221-11 du Code de la mutualité, toutes les actions dérivant du présent contrat sont prescrites par deux ans à compter de l'événement qui y donne naissance.",
          ],
        },
      ],
    },
  ];
}
