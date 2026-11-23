"use client";

import { useState } from "react";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import { Switch } from "@/components/ui/Switch";
import { cn } from "@/lib/cn";
import { reglerPrelancement } from "@/lib/plateforme/actions";

const ECHEC = "L’opération n’a pas abouti. Réessayez.";

/**
 * Le pré-lancement de la plateforme (0082, 23 novembre 2026), sur la page Formations du back-office. Activé, les
 * étudiants voient le catalogue et les fiches, mais n'ouvrent aucune leçon et ne s'inscrivent pas ; le désactiver, c'est
 * lancer. Chaque bascule se confirme : elle vaut pour tous les étudiants, tout de suite.
 */
export function ReglagePrelancement({ actif, className }: { actif: boolean; className?: string }) {
  const [valeur, setValeur] = useState(actif);
  const [demande, setDemande] = useState<boolean | null>(null);
  const [erreur, setErreur] = useState<string | undefined>();

  async function confirmer() {
    if (demande === null) return;
    const r = await reglerPrelancement(demande).catch(() => ({ ok: false as const, message: ECHEC }));
    if (!r.ok) {
      setErreur(r.message);
      throw new Error(r.message);
    }
    setValeur(demande);
  }

  return (
    <section aria-label="Pré-lancement" className={cn("rounded-carte border border-bordure-carte px-[19px] py-[18px] max-sm:p-4", className)}>
      <Switch
        label="Pré-lancement"
        description="Les étudiants voient le catalogue et les fiches, mais aucune formation ne s’ouvre encore."
        checked={valeur}
        onCheckedChange={(v) => {
          setErreur(undefined);
          setDemande(v);
        }}
      />
      <ConfirmDialog
        open={demande !== null}
        onOpenChange={(ouverte) => {
          if (!ouverte) {
            setDemande(null);
            setErreur(undefined);
          }
        }}
        title={demande ? "Passer en pré-lancement ?" : "Lancer Étudium ?"}
        description={
          demande
            ? "Les étudiants ne pourront plus ouvrir de leçon ni s’inscrire, jusqu’à ce que vous désactiviez le pré-lancement."
            : "Toutes les formations publiées s’ouvrent aux étudiants, tout de suite."
        }
        confirmLabel={demande ? "Passer en pré-lancement" : "Lancer"}
        errorMessage={erreur}
        onConfirm={confirmer}
      />
    </section>
  );
}
