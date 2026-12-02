import { Certificate01Icon, Mortarboard01Icon, Tick02Icon } from "@hugeicons/core-free-icons";
import { Photo } from "@/components/landing/Photo";
import { Icon } from "@/components/ui/Icon";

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

/** En bas de la photo, en verre : une formation en cours et un certificat obtenu. Inventés, donc jamais lus. */
function Illustration() {
  return (
    <div aria-hidden="true" className="flex flex-wrap items-end justify-between gap-3">
      <div className="verre verre-clair flex w-[260px] flex-col gap-2 rounded-[20px] px-3.5 py-3">
        <div className="flex items-center gap-2.5">
          <span className="flex size-9 flex-none items-center justify-center rounded-[11px] bg-bleu text-white">
            <Icon icon={Mortarboard01Icon} size={18} />
          </span>
          <span className="flex min-w-0 flex-col">
            <span className="text-[13.5px] leading-[18px] font-semibold text-nuit">Maîtriser Microsoft Excel</span>
            <span className="text-[11.5px] leading-4 text-nuit/80">Leçon 9 sur 14</span>
          </span>
        </div>
        <span className="flex items-center gap-2">
          <span className="block h-1.5 flex-1 overflow-hidden rounded-full bg-nuit/12">
            <span className="block h-full w-[68%] rounded-full bg-bleu" />
          </span>
          <span className="text-[11.5px] leading-4 font-semibold text-nuit">68 %</span>
        </span>
      </div>
      <div className="verre verre-sombre flex items-center gap-2.5 rounded-full py-2 pr-4 pl-2">
        <span className="flex size-9 items-center justify-center rounded-full bg-white text-bleu">
          <Icon icon={Certificate01Icon} size={18} />
        </span>
        <span className="flex flex-col">
          <span className="text-sm leading-5 font-semibold text-white">Certificat obtenu</span>
          <span className="text-xs leading-4 text-white/85">Vérifiable par QR Code</span>
        </span>
      </div>
    </div>
  );
}

/**
 * Bannière des écrans de compte sur ordinateur (NdConnexion, NdInscription, NdMotDePasse), au style de la page d'accueil
 * depuis le 2 décembre 2026 : la photo d'étudiants avec leurs ordinateurs à Cotonou, la phrase dans un panneau en verre
 * sombre en haut, une formation en cours et un certificat en verre en bas.
 */
export function AuthAside({ variant }: { variant: AuthAsideVariant }) {
  const { pastille, phrase } = TEXTES[variant];
  return (
    <aside className="relative hidden min-w-0 flex-[1_1_400px] flex-col justify-between gap-8 overflow-hidden rounded-[36px] bg-[#2A2F55] p-[clamp(16px,2.4vw,28px)] lg:flex">
      <Photo fichier="amis-cotonou.jpg" position="28% 70%" sizes="50vw" prioritaire />
      <div className="verre verre-sombre flex max-w-[520px] flex-col gap-4 rounded-[26px] p-[clamp(20px,2.4vw,30px)]">
        <span className="inline-flex items-center self-start rounded-full bg-white/15 px-3.5 py-1.5 text-[12.5px] leading-4 font-semibold tracking-[0.04em] text-white uppercase ring-1 ring-white/25 ring-inset">
          {pastille}
        </span>
        <p className="m-0 text-[clamp(26px,2.8vw,38px)] leading-[1.1] font-bold tracking-[-0.035em] text-balance text-white">{phrase}</p>
        {variant === "inscription" && (
          <ul className="m-0 flex list-none flex-col gap-3 p-0">
            {AVANTAGES.map((a) => (
              <li key={a} className="flex items-center gap-3 text-[15px] leading-[22px] text-white">
                <span className="flex size-7 flex-none items-center justify-center rounded-full bg-white text-bleu">
                  <Icon icon={Tick02Icon} size={16} />
                </span>
                <span>{a}</span>
              </li>
            ))}
          </ul>
        )}
        {variant === "compte" && (
          <p className="m-0 max-w-[480px] text-base leading-[26px] text-pretty text-white/88">
            Vos formations, votre progression et vos certificats restent sur votre compte.
          </p>
        )}
      </div>
      <Illustration />
    </aside>
  );
}
