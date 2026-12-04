import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { useState } from "react";
import { afterEach, describe, expect, it } from "vitest";
import FeedbackReviewWorkspace from "./FeedbackReviewWorkspace";

afterEach(cleanup);

describe("appunti temporanei del feedback", () => {
  it("lascia i commenti consultabili e conserva il testo quando il pannello viene chiuso", () => {
    render(
      <FeedbackReviewWorkspace clientName="Atleta demo" onBack={() => {}}>
        <details>
          <summary>Trazioni</summary>
          <p>Ultima serie più lenta.</p>
        </details>
      </FeedbackReviewWorkspace>,
    );
    const toggle = screen.getByRole("button", { name: "Note" });
    expect(toggle).toHaveAttribute("aria-expanded", "false");

    fireEvent.click(toggle);
    const textarea = screen.getByRole("textbox", { name: "Appunti" });
    expect(textarea).toHaveFocus();
    fireEvent.change(textarea, { target: { value: "Ricordare il fermo." } });
    fireEvent.click(screen.getByText("Trazioni"));
    expect(screen.getByText("Ultima serie più lenta.")).toBeVisible();

    fireEvent.click(toggle);
    expect(screen.queryByRole("textbox", { name: "Appunti" })).not.toBeInTheDocument();
    expect(screen.getByText("Ultima serie più lenta.")).toBeVisible();
    fireEvent.click(toggle);
    expect(screen.getByRole("textbox", { name: "Appunti" })).toHaveValue("Ricordare il fermo.");
  });

  it("riparte da un foglio vuoto quando si riapre il feedback dall’elenco", () => {
    function Consultazione() {
      const [clientOpen, setClientOpen] = useState(true);
      return clientOpen ? (
        <FeedbackReviewWorkspace clientName="Atleta demo" onBack={() => setClientOpen(false)}>
          <p>Feedback del cliente</p>
        </FeedbackReviewWorkspace>
      ) : <button onClick={() => setClientOpen(true)}>Apri feedback</button>;
    }

    render(<Consultazione />);
    fireEvent.click(screen.getByRole("button", { name: "Note" }));
    fireEvent.change(screen.getByRole("textbox", { name: "Appunti" }), { target: { value: "Appunto di prova" } });
    fireEvent.click(screen.getByRole("button", { name: "Torna all'elenco clienti" }));
    fireEvent.click(screen.getByRole("button", { name: "Apri feedback" }));
    fireEvent.click(screen.getByRole("button", { name: "Note" }));
    expect(screen.getByRole("textbox", { name: "Appunti" })).toHaveValue("");
  });
});
