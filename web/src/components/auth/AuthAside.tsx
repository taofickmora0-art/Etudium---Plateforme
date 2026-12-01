import { Certificate01Icon, Tick02Icon } from "@hugeicons/core-free-icons";
import { CARTE_DOUCE, TEINTES_CARTE } from "@/components/ui/Doux";
import { Icon } from "@/components/ui/Icon";
import { IconTile } from "@/components/ui/IconTile";
import { ProgressBar, ProgressMeta } from "@/components/ui/Progress";
import { Tag } from "@/components/ui/Tag";
import { TrioParcours, TuileParcours } from "@/components/ui/TuilesParcours";
import { Etincelle } from "@/components/ui/TuileVolume";
import { cn } from "@/lib/cn";

export type AuthAsideVariant = "connexion" | "inscription" | "compte";

const TEXTES: Record<AuthAsideVariant, { pastille: string; phrase: string }> = {
  connexion: { pastille: "Formation · Pratique · Accompagnement", phrase: "L’écosystème des étudiants, pendant et après leurs études." },
  inscription: { pastille: "Compte gratuit", phrase: "Apprenez, pratiquez, faites-vous accompagner." },
  compte: { pastille: "Votre compte", phrase: "Votre progression est enregistrée." },
};

const AVANTAGES = [
  "Des formations gratuites dès la création du compte",
  "Votre progression sauvegardée sur tous vos appareils",
  "Des certificats vérifiables par QR Code",
];

/** Illustration décorative du bas : une carte de formation inclinée et la pastille « Certificat obtenu ». */
function Illustration() {
  return (
    <div aria-hidden="true" className="flex justify-center px-3">
      <div className="relative w-full max-w-[380px] pb-11">
        <div className="-rotate-2 rounded-carte shadow-[0_24px_50px_-20px_rgba(11,24,201,0.45)]">
          <div className="box-border flex min-w-0 flex-col rounded-carte border border-bordure-carte bg-panneau px-[19px] pt-[22px] pb-[17px]">
            <div className="flex items-start justify-between gap-2">
              <span className="ml-1 flex">
                <TuileParcours parcours="academique" className="size-11 -rotate-6" />
              </span>
              <Tag tone="academique">Académique</Tag>
            </div>
            <p className="mt-[21px] mb-0 truncate text-base leading-6 font-semibold text-encre">Maîtriser Microsoft Excel</p>
            <p className="mt-[11px] mb-0 h-10 overflow-hidden text-xs leading-5 text-discret">Module 3 - Les tableaux croisés dynamiques</p>
            <ProgressBar value={68} className="mt-[17px] -ml-px" />
            <ProgressMeta value={68} timeLabel="2 h restantes" className="mt-2 flex-nowrap" />
          </div>
        </div>
        <div className="absolute -right-3 bottom-0 flex rotate-2 items-center gap-3 rounded-carte bg-panneau py-2.5 pr-4 pl-2.5 shadow-[0_18px_40px_-18px_rgba(11,24,201,0.45)]">
          <IconTile icon={Certificate01Icon} tone="reussite" />
          <span className="flex flex-col">
            <span className="text-sm leading-5 font-semibold text-encre">Certificat obtenu</span>
            <span className="text-xs leading-[18px] text-discret">Vérifiable par QR Code</span>
          </span>
        </div>
      </div>
    </div>
  );
}

/**
 * Bannière des écrans de compte sur ordinateur (NdConnexion, NdInscription, NdMotDePasse), au style clair de la page
 * d'accueil depuis le 1er décembre 2026 : carte douce à dégradé bleu, les trois parcours en tuiles, texte foncé.
 */
export function AuthAside({ variant }: { variant: AuthAsideVariant }) {
  const { pastille, phrase } = TEXTES[variant];
  return (
    <aside
      className={cn(
        CARTE_DOUCE,
        TEINTES_CARTE.bleu,
        "hidden min-w-0 flex-[1_1_400px] justify-between gap-10 overflow-hidden rounded-panneau p-[clamp(28px,4vw,56px)] text-titre lg:flex",
      )}
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <Etincelle className="absolute top-[12%] right-[14%] size-6 text-bleu-moyen" />
        <Etincelle className="absolute top-[46%] right-[8%] size-4 text-business-clair" />
      </div>
      <div className="relative flex flex-col gap-[18px]">
        <TrioParcours taille="sm" className="mb-1" />
        <span className="inline-flex items-center gap-2 self-start rounded-full bg-bleu-clair px-[13px] py-1.5 text-[13px] leading-[18px] font-semibold text-bleu ring-1 ring-bleu/12 ring-inset">
          {pastille}
        </span>
        <p className="m-0 max-w-[520px] text-[clamp(28px,3.2vw,42px)] leading-[1.1] font-semibold tracking-[-0.03em] text-balance text-titre">{phrase}</p>
        {variant === "inscription" && (
          <ul className="m-0 mt-2 flex list-none flex-col gap-3.5 p-0">
            {AVANTAGES.map((a) => (
              <li key={a} className="flex items-center gap-3 text-base leading-6 text-texte">
                <span className="flex size-[30px] flex-none items-center justify-center rounded-puce bg-bleu-clair text-bleu">
                  <Icon icon={Tick02Icon} size={18} />
                </span>
                <span>{a}</span>
              </li>
            ))}
          </ul>
        )}
        {variant === "compte" && (
          <p className="m-0 max-w-[480px] text-base leading-[26px] text-pretty text-ardoise">
            Vos formations, votre progression et vos certificats restent sur votre compte.
          </p>
        )}
      </div>
      <div className="relative">
        <Illustration />
      </div>
    </aside>
  );
}
