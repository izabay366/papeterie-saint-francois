export interface DocumentTemplate {
  id: string;
  title: string;
  titleFr: string;
  category: 'contracts' | 'financial' | 'administrative' | 'corporate';
  description: string;
  descriptionFr: string;
  fields: {
    id: string;
    label: string;
    labelFr: string;
    type: 'text' | 'date' | 'number' | 'textarea';
    placeholder: string;
    defaultValue?: string;
  }[];
  generateText: (values: Record<string, string>, lang?: 'en' | 'fr') => string;
}

export const documentTemplates: DocumentTemplate[] = [
  {
    id: "formal-notice-payment",
    title: "Formal Notice to Pay (Mise en demeure de payer)",
    titleFr: "Mise en Demeure de Payer (Mise en demeure)",
    category: "financial",
    description: "Statutorily compliant pre-litigation demand letter to recover unpaid debts, invoices, or rent arrears.",
    descriptionFr: "Lettre de sommation précontentieuse conforme aux règles de droit pour le recouvrement de créances impayées ou loyers.",
    fields: [
      { id: "creditorName", label: "Creditor (Your Name / Company)", labelFr: "Créancier (Votre Nom / Société)", type: "text", placeholder: "e.g. SARL St François Commerce" },
      { id: "debtorName", label: "Debtor (Debtor Name / Company)", labelFr: "Débiteur (Nom du débiteur / Société)", type: "text", placeholder: "e.g. M. Robert Mensah" },
      { id: "debtorAddress", label: "Debtor Address", labelFr: "Adresse du débiteur", type: "text", placeholder: "e.g. 45 Rue de la République" },
      { id: "amountDue", label: "Amount Due ($ / Local Currency)", labelFr: "Montant dû (Devise)", type: "number", placeholder: "e.g. 1500" },
      { id: "invoiceRef", label: "Invoice / Contract Reference", labelFr: "Référence Facture ou Contrat", type: "text", placeholder: "e.g. Facture n° FAC-2026-088" },
      { id: "dueDate", label: "Original Due Date", labelFr: "Date d'échéance initiale", type: "date", placeholder: "" },
      { id: "gracePeriodDays", label: "Grace Period Allowed (Days)", labelFr: "Délai accordé (Jours)", type: "number", placeholder: "e.g. 8", defaultValue: "8" },
    ],
    generateText: (values, lang = 'en') => {
      const today = new Date().toLocaleDateString(lang === 'fr' ? 'fr-FR' : 'en-US');
      if (lang === 'fr') {
        return `LETTRE RECOMMANDÉE AVEC ACCUSÉ DE RÉCEPTION OU REMISE EN MAINS PROPRES

De : ${values.creditorName || "[NOM DU CRÉANCIER]"}
Date : ${today}

À l'attention de :
${values.debtorName || "[NOM DU DÉBITEUR]"}
${values.debtorAddress || "[ADRESSE DU DÉBITEUR]"}

OBJET : MISE EN DEMEURE DE PAYER AVANT POURSUITES JUDICIAIRES
RÉFÉRENCE : ${values.invoiceRef || "[RÉFÉRENCE FACTURE / CONTRAT]"}
MONTANT TOTAL DÛ : ${values.amountDue || "0.00"} USD

Madame, Monsieur,

Sauf erreur de notre part, nous constatons qu'à ce jour, la facture/créance référencée ci-dessus, d'un montant principal de ${values.amountDue || "0.00"} USD, arrivée à échéance le ${values.dueDate || "[DATE ÉCHÉANCE]"}, demeure impayée malgré nos relances amiables préalables.

Par la présente, nous vous METTONS FORMELLEMENT EN DEMEURE de procéder au règlement intégral de la somme de ${values.amountDue || "0.00"} USD dans un délai impératif de ${values.gracePeriodDays || "8"} jours à compter de la réception de la présente.

À défaut de règlement dans le délai imparti ou d'accord amiable de paiement validé par écrit :
1. Les intérêts légaux de retard et frais de recouvrement commenceront à courir de plein droit ;
2. Le dossier sera immédiatement transmis à notre Cabinet de Conseil Juridique St François aux fins de saisine de la juridiction compétente en référé-provision ou ordonnance d'injonction de payer.

Sous toutes réserves d'actions de droit.

Fait pour valoir ce que de droit,

Signature du Créancier :
${values.creditorName || "[NOM DU CRÉANCIER]"}`;
      }

      return `FORMAL NOTICE OF PAYMENT DEMAND
SENT VIA REGISTERED MAIL OR HAND DELIVERY

From: ${values.creditorName || "[CREDITOR NAME / ENTITY]"}
Date: ${today}

To:
${values.debtorName || "[DEBTOR NAME]"}
${values.debtorAddress || "[DEBTOR ADDRESS]"}

SUBJECT: FORMAL NOTICE TO PAY PRIOR TO LEGAL PROCEEDINGS
REFERENCE: ${values.invoiceRef || "[INVOICE / CONTRACT REF]"}
TOTAL AMOUNT IN ARREARS: $${values.amountDue || "0.00"}

Dear Sir / Madam,

Our records indicate that the debt referenced above in the principal amount of $${values.amountDue || "0.00"}, which fell due on ${values.dueDate || "[DUE DATE]"}, remains wholly unpaid despite our previous informal reminders.

We hereby serve formal notice upon you to discharge the total outstanding debt of $${values.amountDue || "0.00"} within ${values.gracePeriodDays || "8"} calendar days of receipt of this notice.

Should you fail to effect full payment within this specified timeframe:
1. Statutory interest and recovery costs shall accrue as permitted by law;
2. This matter will immediately be referred to our Legal Counsel at Papeteria St François to initiate expedited judicial recovery proceedings.

All legal rights and remedies strictly reserved.

Sincerely,

Authorized Signature:
${values.creditorName || "[CREDITOR NAME]"}`;
    }
  },
  {
    id: "residential-lease-agreement",
    title: "Residential Tenancy Agreement (Bail d'habitation)",
    titleFr: "Contrat de Bail d'Habitation (Residential Lease)",
    category: "contracts",
    description: "Standard compliant residential rental contract outlining landlord and tenant obligations, deposit, and term.",
    descriptionFr: "Contrat de location résidentielle précisant le loyer, la caution de garantie, l'état des lieux et la durée du bail.",
    fields: [
      { id: "landlordName", label: "Landlord Full Name", labelFr: "Nom complet du Bailleur (Propriétaire)", type: "text", placeholder: "e.g. Mme Jacqueline Dupont" },
      { id: "tenantName", label: "Tenant Full Name", labelFr: "Nom complet du Preneur (Locataire)", type: "text", placeholder: "e.g. M. Eric Kaboré" },
      { id: "propertyAddress", label: "Premises Address & Description", labelFr: "Adresse et description des lieux", type: "text", placeholder: "e.g. Appartement 3 pièces, 12 Rue des Palmiers" },
      { id: "monthlyRent", label: "Monthly Rent Amount", labelFr: "Montant du Loyer Mensuel", type: "number", placeholder: "e.g. 450" },
      { id: "securityDeposit", label: "Security Deposit Amount", labelFr: "Montant du Dépôt de Garantie (Caution)", type: "number", placeholder: "e.g. 900" },
      { id: "startDate", label: "Lease Effective Date", labelFr: "Date de prise d'effet du bail", type: "date", placeholder: "" },
      { id: "leaseDurationYears", label: "Duration (Years)", labelFr: "Durée du bail (Années)", type: "number", placeholder: "e.g. 1", defaultValue: "1" }
    ],
    generateText: (values, lang = 'en') => {
      if (lang === 'fr') {
        return `CONTRAT DE BAIL À USAGE D'HABITATION
Conforme aux lois et règlements régissant les baux d'habitation

ENTRE LES SOUSSIGNÉS :

LE BAILLEUR :
${values.landlordName || "[NOM DU PROPRIÉTAIRE]"}, ci-après dénommé "Le Bailleur", d'une part,

ET

LE LOCATAIRE :
${values.tenantName || "[NOM DU LOCATAIRE]"}, ci-après dénommé "Le Preneur", d'autre part.

ARTICLE 1 - DÉSIGNATION DES LIEUX
Le Bailleur donne en location au Preneur les locaux désignés ci-après :
${values.propertyAddress || "[DESCRIPTION ET ADRESSE DU LOGEMENT]"}.
Le Preneur déclare visiter et accepter les lieux dans leur état actuel, constaté par état des lieux contradictoire.

ARTICLE 2 - DURÉE DU CONTRAT
Le présent contrat est consenti pour une durée de ${values.leaseDurationYears || "1"} an(s) renouvelable, prenant effet à compter du ${values.startDate || "[DATE PRISE D'EFFET]"}.

ARTICLE 3 - LOYER ET CHARGES
La présente location est consentie moyennant un loyer mensuel payable d'avance le premier jour de chaque mois, fixé à la somme de ${values.monthlyRent || "0.00"} USD.

ARTICLE 4 - DÉPÔT DE GARANTIE
À titre de garantie de l'exécution de ses obligations, le Preneur verse ce jour au Bailleur la somme de ${values.securityDeposit || "0.00"} USD, équivalente à deux mois de loyer. Cette somme ne produit aucun intérêt et sera restituée en fin de bail après remise des clés et apurement complet des comptes.

ARTICLE 5 - ENREGISTREMENT ET TIMBRE
Le présent bail sera soumis aux formalités d'enregistrement requises par la loi, avec assistance du Cabinet Juridique St François.

Fait en trois (3) exemplaires originaux, à St François, le ${new Date().toLocaleDateString('fr-FR')}.

Le Bailleur                                      Le Locataire
(Signature précédée de "Lu et approuvé")          (Signature précédée de "Lu et approuvé")`;
      }

      return `RESIDENTIAL LEASE AGREEMENT

BETWEEN THE UNDERSIGNED PARTIES:

THE LANDLORD:
${values.landlordName || "[LANDLORD NAME]"}, hereinafter referred to as "The Landlord",

AND

THE TENANT:
${values.tenantName || "[TENANT NAME]"}, hereinafter referred to as "The Tenant".

SECTION 1 - DESCRIPTION OF PREMISES
The Landlord leases to the Tenant the following residential property:
${values.propertyAddress || "[PREMISES ADDRESS & DETAILS]"}.

SECTION 2 - TERM
This tenancy shall be for a term of ${values.leaseDurationYears || "1"} year(s), commencing on ${values.startDate || "[START DATE]"}.

SECTION 3 - RENT
The monthly rent is agreed at $${values.monthlyRent || "0.00"} payable in advance on or before the 1st day of each calendar month.

SECTION 4 - SECURITY DEPOSIT
Upon execution of this Agreement, the Tenant deposits with the Landlord the sum of $${values.securityDeposit || "0.00"} as security for full compliance with the terms hereof.

Executed in duplicate counterparts on ${new Date().toLocaleDateString('en-US')}.

The Landlord                                      The Tenant
Signature: ______________________                 Signature: ______________________`;
    }
  },
  {
    id: "power-of-attorney",
    title: "General Power of Attorney (Procuration sous seing privé)",
    titleFr: "Procuration Spéciale / Générale (Power of Attorney)",
    category: "administrative",
    description: "Official legal mandate authorizing an agent or representative to execute administrative, business, or civil transactions.",
    descriptionFr: "Mandat juridique autorisant un représentant à agir, signer ou retirer des documents administratifs et commerciaux.",
    fields: [
      { id: "principalName", label: "Principal (Person Granting Authority)", labelFr: "Mandant (Personne donnant procuration)", type: "text", placeholder: "e.g. M. Alain Dubois" },
      { id: "agentName", label: "Agent / Attorney-in-Fact (Representative)", labelFr: "Mandataire (Représentant désigné)", type: "text", placeholder: "e.g. Mme Sophie Laurent" },
      { id: "scopeOfAuthority", label: "Scope of Authority / Mandate Description", labelFr: "Objet du mandat / Pouvoirs conférés", type: "textarea", placeholder: "e.g. Accomplir les formalités d'immatriculation d'entreprise, signer les formulaires administratifs et retirer le registre de commerce." },
      { id: "validUntil", label: "Expiration Date", labelFr: "Date de fin de validité", type: "date", placeholder: "" }
    ],
    generateText: (values, lang = 'en') => {
      if (lang === 'fr') {
        return `PROCURATION SOUS SEING PRIVÉ

Je soussigné(e) :
${values.principalName || "[NOM DU MANDANT]"}, titulaire de la pièce d'identité n° ______________ délivrée le ______________ ;

DONNE PAR LA PRÉSENTE POUVOIR ET MANDAT EXPRÈS À :
${values.agentName || "[NOM DU MANDATAIRE]"}, titulaire de la pièce d'identité n° ______________ délivrée le ______________ ;

POUR AGIR EN MON NOM ET POUR MON COMPTE AUX FINS SUIVANTES :
${values.scopeOfAuthority || "[DÉFINITION PRÉCISE DES POUVOIRS CONFÉRÉS]"}

En vertu de la présente procuration, le mandataire susnommé est expressément habilité à déposer tous dossiers, signer tous registres, formulaires, bordereaux et quittances, et faire généralement tout ce qui sera nécessaire pour l'accomplissement dudit mandat.

La présente procuration est valable jusqu'au ${values.validUntil || "[DATE D'EXPIRATION]"}.

Fait à St François, le ${new Date().toLocaleDateString('fr-FR')}.

"Bon pour pouvoir"                               "Bon pour acceptation de pouvoir"
Signature du Mandant :                           Signature du Mandataire :`;
      }

      return `GENERAL POWER OF ATTORNEY / LEGAL MANDATE

I, the undersigned:
${values.principalName || "[PRINCIPAL NAME]"}, holder of ID / Passport No. __________________;

HEREBY APPOINT AND AUTHORIZE:
${values.agentName || "[AGENT NAME]"}, holder of ID / Passport No. __________________;

AS MY TRUE AND LAWFUL REPRESENTATIVE FOR AND IN MY NAME TO:
${values.scopeOfAuthority || "[PRECISE DESCRIPTION OF POWERS GRANTED]"}

The Agent is authorized to sign all applications, acknowledgments, registries, and administrative deeds required to fulfill this mandate.

This authorization shall remain in full force and effect until ${values.validUntil || "[EXPIRATION DATE]"}.

Executed on ${new Date().toLocaleDateString('en-US')}.

Principal Signature:                             Agent Signature:
___________________________                      ___________________________`;
    }
  }
];

