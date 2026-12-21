import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";

// Public page (no sign-in required, see utils/supabase/middleware.ts).
// Linked from the OmniScan App Store listing: keep the URL /confidentialite stable.

export const metadata: Metadata = {
  title: "Politique de confidentialité – Omnicity",
  description:
    "Comment Omnicity et l'application OmniScan collectent, utilisent et protègent vos données personnelles.",
};

const CONTACT_EMAIL = "contact@theomnicity.com";
const LAST_UPDATE = "21 décembre 2026";

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-8">
      <h2 className="text-xl sm:text-2xl font-bold mt-12 mb-4">{title}</h2>
      <div className="flex flex-col gap-4">{children}</div>
    </section>
  );
}

function List({ children }: { children: ReactNode }) {
  return <ul className="list-disc pl-6 flex flex-col gap-2">{children}</ul>;
}

function Mail() {
  return (
    <a className="underline font-medium" href={`mailto:${CONTACT_EMAIL}`}>
      {CONTACT_EMAIL}
    </a>
  );
}

const SECTIONS: { id: string; title: string }[] = [
  { id: "responsable", title: "1. Qui sommes-nous ?" },
  { id: "donnees", title: "2. Les données que nous traitons" },
  { id: "finalites", title: "3. Pourquoi nous les utilisons" },
  { id: "destinataires", title: "4. Qui y a accès" },
  { id: "transferts", title: "5. Transferts hors de l'Union européenne" },
  { id: "conservation", title: "6. Combien de temps nous les gardons" },
  { id: "cookies", title: "7. Cookies et stockage local" },
  { id: "securite", title: "8. Sécurité" },
  { id: "clients", title: "9. Les données de vos propres clients" },
  { id: "droits", title: "10. Vos droits" },
  { id: "modifications", title: "11. Modifications de cette politique" },
];

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen w-full px-4 py-10 sm:py-16 flex justify-center">
      <article className="w-full max-w-3xl bg-card/95 text-card-foreground rounded-2xl shadow-xl px-6 py-10 sm:px-12 sm:py-14 text-[15px] sm:text-base leading-7">
        <Link href="/login" className="text-sm underline text-foreground/70 hover:text-foreground">
          ← Retour à Omnicity
        </Link>

        <h1 className="text-3xl sm:text-4xl font-bold mt-6 mb-2">Politique de confidentialité</h1>
        <p className="text-sm text-card-foreground/60 mb-8">Dernière mise à jour : {LAST_UPDATE}</p>

        <p>
          Cette politique explique quelles données personnelles nous traitons lorsque vous utilisez la plateforme web
          Omnicity (<span className="font-medium">app.theomnicity.com</span>) et l&apos;application iOS{" "}
          <span className="font-medium">OmniScan</span>, pourquoi nous les traitons et quels sont vos droits. Elle
          s&apos;applique aux deux services, qui fonctionnent avec le même compte.
        </p>

        <nav aria-label="Sommaire" className="mt-8 rounded-xl border border-border p-5">
          <p className="font-semibold mb-2">Sommaire</p>
          <ol className="flex flex-col gap-1">
            {SECTIONS.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="underline text-card-foreground/80 hover:text-card-foreground">
                  {s.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <Section id="responsable" title={SECTIONS[0].title}>
          <p>
            Omnicity édite une plateforme destinée aux professionnels de l&apos;immobilier, ainsi que
            l&apos;application OmniScan, qui permet de scanner les pièces d&apos;un bien en 3D. Omnicity est
            responsable du traitement des données décrites ici.
          </p>
          <p>
            Pour toute question sur vos données personnelles, écrivez-nous à <Mail />.
          </p>
          <p>
            Le service est réservé aux professionnels. Les comptes sont créés sur la plateforme web, puis activés par
            Omnicity. L&apos;application OmniScan ne crée pas de compte : elle se connecte avec un compte existant.
            Le service n&apos;est pas destiné aux mineurs.
          </p>
        </Section>

        <Section id="donnees" title={SECTIONS[1].title}>
          <p className="font-semibold">Votre compte</p>
          <List>
            <li>Votre adresse e-mail et votre mot de passe. Le mot de passe est stocké sous forme chiffrée par notre prestataire d&apos;authentification : nous ne pouvons pas le lire.</li>
            <li>Le statut de votre compte (en attente ou activé) et votre rôle.</li>
          </List>

          <p className="font-semibold">Les biens et les dossiers que vous gérez</p>
          <List>
            <li>L&apos;adresse et les caractéristiques des biens immobiliers.</li>
            <li>Le nom et le prénom des clients ou propriétaires que vous associez à un bien.</li>
            <li>Les informations énergétiques (DPE, simulations de travaux) et les documents que vous déposez : plans, devis, photos.</li>
          </List>

          <p className="font-semibold">Les scans réalisés avec OmniScan</p>
          <List>
            <li>
              Le modèle 3D de chaque pièce scannée : murs, portes, fenêtres, meubles et leurs dimensions, enregistré
              sous forme de fichier (JSON et USDZ) et rattaché au bien choisi et à votre compte.
            </li>
            <li>
              La caméra et le scanner LiDAR de votre appareil sont utilisés uniquement pendant le scan, directement sur
              l&apos;appareil. Aucune photo ni vidéo n&apos;est enregistrée ou envoyée : seul le modèle 3D est transmis.
            </li>
          </List>

          <p className="font-semibold">Les données techniques</p>
          <List>
            <li>Les jetons de session qui vous gardent connecté.</li>
            <li>Les journaux techniques de nos serveurs et de nos hébergeurs (adresse IP, date et type de requête), utilisés pour faire fonctionner et sécuriser le service.</li>
          </List>

          <p>
            Nous ne collectons pas votre position géographique, vos contacts ni aucune donnée de suivi publicitaire.
            Nous n&apos;utilisons pas d&apos;outil de mesure d&apos;audience et nous ne vendons aucune donnée.
          </p>
        </Section>

        <Section id="finalites" title={SECTIONS[2].title}>
          <List>
            <li>
              <span className="font-medium">Fournir le service</span> : vous connecter, afficher vos biens, enregistrer
              vos scans et vos documents, produire les plans, les estimations énergétiques et l&apos;aménagement
              virtuel. Base légale : l&apos;exécution du contrat qui nous lie.
            </li>
            <li>
              <span className="font-medium">Gérer les comptes</span> : vérifier l&apos;adresse e-mail, activer les
              comptes professionnels, répondre à vos demandes. Base légale : l&apos;exécution du contrat.
            </li>
            <li>
              <span className="font-medium">Sécuriser le service</span> : contrôler les accès, prévenir les abus,
              diagnostiquer les pannes. Base légale : notre intérêt légitime à protéger la plateforme et ses
              utilisateurs.
            </li>
            <li>
              <span className="font-medium">Respecter nos obligations légales</span>, lorsque la loi nous impose de
              conserver ou de communiquer certaines données.
            </li>
          </List>
        </Section>

        <Section id="destinataires" title={SECTIONS[3].title}>
          <p>
            Vos données sont accessibles à vous seul et aux membres de l&apos;équipe Omnicity qui en ont besoin pour
            gérer le service. Nous faisons aussi appel à des prestataires techniques (sous-traitants), qui traitent les
            données uniquement pour notre compte et selon nos instructions :
          </p>
          <List>
            <li><span className="font-medium">Supabase</span> : authentification, base de données et stockage des fichiers (scans, documents).</li>
            <li><span className="font-medium">Fly.io</span> : hébergement de notre serveur d&apos;API, utilisé par le site et par OmniScan.</li>
            <li><span className="font-medium">Vercel</span> : hébergement de la plateforme web.</li>
            <li><span className="font-medium">Anthropic</span> : analyse du modèle 3D d&apos;une pièce pour proposer un aménagement virtuel, uniquement lorsque vous lancez cette fonctionnalité.</li>
            <li><span className="font-medium">Kelvin</span> : récupération des données énergétiques (DPE) et simulations de travaux à partir de l&apos;adresse d&apos;un bien.</li>
            <li><span className="font-medium">Mapbox</span> : recherche d&apos;adresses et affichage de cartes.</li>
          </List>
          <p>
            Nous ne vendons ni ne louons vos données. Nous ne les communiquons à des autorités que si la loi nous y
            oblige.
          </p>
        </Section>

        <Section id="transferts" title={SECTIONS[4].title}>
          <p>
            Certains de ces prestataires peuvent traiter des données en dehors de l&apos;Union européenne, notamment
            aux États-Unis. Ces transferts sont encadrés par les garanties prévues par le RGPD : décision
            d&apos;adéquation (EU-US Data Privacy Framework) ou clauses contractuelles types de la Commission
            européenne. Vous pouvez nous demander plus de détails à <Mail />.
          </p>
        </Section>

        <Section id="conservation" title={SECTIONS[5].title}>
          <List>
            <li>Les données du compte, des biens, des scans et des documents sont conservées tant que votre compte est actif.</li>
            <li>Lorsque votre compte est supprimé, ces données sont effacées dans un délai de 30 jours, sauf si la loi nous oblige à en garder une partie plus longtemps.</li>
            <li>Les journaux techniques sont conservés pour une durée limitée fixée par nos hébergeurs, puis supprimés automatiquement.</li>
          </List>
        </Section>

        <Section id="cookies" title={SECTIONS[6].title}>
          <p>
            La plateforme web utilise uniquement des cookies strictement nécessaires à son fonctionnement : ils
            permettent de vous garder connecté de façon sécurisée. Elle utilise aussi le stockage local de votre
            navigateur pour mémoriser des préférences d&apos;affichage, comme le thème clair ou sombre.
          </p>
          <p>
            Nous n&apos;utilisons aucun cookie publicitaire ni de mesure d&apos;audience. Ces cookies nécessaires ne
            demandent pas votre consentement, conformément aux recommandations de la CNIL.
          </p>
        </Section>

        <Section id="securite" title={SECTIONS[7].title}>
          <p>
            Les échanges entre votre appareil et nos serveurs sont chiffrés (HTTPS). L&apos;accès aux données est
            limité par compte : chaque utilisateur ne voit que ses propres biens et scans. Les mots de passe ne sont
            jamais stockés en clair. Aucun système n&apos;étant infaillible, nous vous invitons à choisir un mot de
            passe unique et à nous signaler tout problème à <Mail />.
          </p>
        </Section>

        <Section id="clients" title={SECTIONS[8].title}>
          <p>
            En tant que professionnel, vous pouvez enregistrer des informations sur vos clients ou sur les
            propriétaires des biens (nom, adresse, documents). Pour ces données, vous restez responsable de leur
            collecte et de l&apos;information des personnes concernées ; Omnicity les traite pour votre compte, dans
            le seul but de vous fournir le service.
          </p>
        </Section>

        <Section id="droits" title={SECTIONS[9].title}>
          <p>Conformément au RGPD et à la loi Informatique et Libertés, vous pouvez :</p>
          <List>
            <li>accéder à vos données et en obtenir une copie ;</li>
            <li>les faire rectifier ou compléter ;</li>
            <li>demander leur effacement, y compris la suppression complète de votre compte ;</li>
            <li>demander la limitation du traitement ou vous y opposer ;</li>
            <li>récupérer les données que vous nous avez fournies dans un format réutilisable (portabilité) ;</li>
            <li>définir des directives sur le sort de vos données après votre décès.</li>
          </List>
          <p>
            Pour exercer ces droits, ou pour demander la suppression de votre compte, écrivez-nous à <Mail /> depuis
            l&apos;adresse e-mail de votre compte. Nous répondons dans un délai d&apos;un mois.
          </p>
          <p>
            Si vous estimez, après nous avoir contactés, que vos droits ne sont pas respectés, vous pouvez adresser une
            réclamation à la CNIL (
            <a className="underline" href="https://www.cnil.fr" target="_blank" rel="noopener noreferrer">
              www.cnil.fr
            </a>
            ).
          </p>
        </Section>

        <Section id="modifications" title={SECTIONS[10].title}>
          <p>
            Nous pouvons mettre à jour cette politique, par exemple lorsque nous ajoutons une fonctionnalité ou un
            prestataire. La date de dernière mise à jour figure en haut de cette page. En cas de changement important,
            nous vous en informerons par e-mail ou sur la plateforme.
          </p>
        </Section>
      </article>
    </main>
  );
}
