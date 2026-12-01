import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ContactForm } from "@/components/architecture/contact-form";

describe("Contact form availability", () => {
  it("clearly explains that inquiries cannot be sent and disables submission", () => {
    render(<ContactForm />);

    expect(screen.getByRole("note")).toHaveTextContent(
      "El canal de recepción todavía no está configurado. No completes ni adjuntes información: no se enviarán tus datos ni tus archivos.",
    );
    expect(screen.getByRole("button", { name: /ENVÍO NO DISPONIBLE/i })).toBeDisabled();
  });
});
