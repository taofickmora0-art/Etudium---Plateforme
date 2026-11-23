// @vitest-environment jsdom
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

// L'interrupteur du pré-lancement (0082, 23 novembre 2026), sur la page Formations du back-office : chaque bascule se
// confirme (elle ferme ou ouvre les formations à tous les étudiants, tout de suite).

const reglerPrelancement = vi.fn();
vi.mock("@/lib/plateforme/actions", () => ({ reglerPrelancement: (actif: boolean) => reglerPrelancement(actif) }));
const { ReglagePrelancement } = await import("@/components/admin/formations/ReglagePrelancement");

beforeEach(() => reglerPrelancement.mockReset());

describe("Le pré-lancement au back-office", () => {
  it("l'activer se confirme, puis l'interrupteur le montre", async () => {
    reglerPrelancement.mockResolvedValue({ ok: true });
    const user = userEvent.setup();
    render(<ReglagePrelancement actif={false} />);
    const interrupteur = screen.getByRole("switch", { name: "Pré-lancement" });
    expect(interrupteur).not.toBeChecked();
    await user.click(interrupteur);
    const fenetre = screen.getByRole("dialog", { name: "Passer en pré-lancement ?" });
    expect(reglerPrelancement).not.toHaveBeenCalled();
    await user.click(within(fenetre).getByRole("button", { name: "Passer en pré-lancement" }));
    expect(reglerPrelancement).toHaveBeenCalledWith(true);
    expect(await screen.findByRole("switch", { name: "Pré-lancement" })).toBeChecked();
  });

  it("le désactiver, c'est lancer : la fenêtre le dit ; un refus reste affiché", async () => {
    reglerPrelancement.mockResolvedValue({ ok: false, message: "Réservé à l’équipe." });
    const user = userEvent.setup();
    render(<ReglagePrelancement actif />);
    await user.click(screen.getByRole("switch", { name: "Pré-lancement" }));
    const fenetre = screen.getByRole("dialog", { name: "Lancer Étudium ?" });
    await user.click(within(fenetre).getByRole("button", { name: "Lancer" }));
    expect(reglerPrelancement).toHaveBeenCalledWith(false);
    expect(await screen.findByText("Réservé à l’équipe.")).toBeInTheDocument();
    // Derrière la fenêtre restée ouverte, l'interrupteur n'a pas bougé.
    expect(screen.getByRole("switch", { name: "Pré-lancement", hidden: true })).toBeChecked();
  });
});
