import { act } from "react";
import { cleanup, render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { HeroTransferForm } from "@/components/site/HeroTransferForm";

function setFieldValue(el: HTMLElement, value: string) {
  const proto =
    el instanceof HTMLSelectElement ? HTMLSelectElement.prototype : HTMLInputElement.prototype;
  const setter = Object.getOwnPropertyDescriptor(proto, "value")?.set;
  act(() => {
    setter?.call(el, value);
    el.dispatchEvent(new Event("input", { bubbles: true }));
    el.dispatchEvent(new Event("change", { bubbles: true }));
  });
}

describe("HeroTransferForm", () => {
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  it("renders all required fields and Book Now button", () => {
    const view = render(<HeroTransferForm />);

    expect(view.getByLabelText(/pickup location/i)).toBeInTheDocument();
    expect(view.getByLabelText(/destination/i)).toBeInTheDocument();
    expect(view.getByLabelText(/pickup date/i)).toBeInTheDocument();
    expect(view.getByLabelText(/pickup time/i)).toBeInTheDocument();
    expect(view.getByLabelText(/number of passengers/i)).toBeInTheDocument();
    expect(view.getByLabelText(/vehicle selection/i)).toBeInTheDocument();
    expect(view.getByRole("button", { name: /book now/i })).toBeInTheDocument();
  });

  it("shows validation errors when submitting empty trip details", () => {
    const view = render(<HeroTransferForm />);

    act(() => {
      view.getByRole("button", { name: /book now/i }).click();
    });

    expect(view.getByText(/enter pickup location/i)).toBeInTheDocument();
    expect(view.getByText(/enter destination/i)).toBeInTheDocument();
    expect(view.getByText(/choose a valid date/i)).toBeInTheDocument();
    expect(view.getByText(/choose pickup time/i)).toBeInTheDocument();
  });

  it("submits a complete airport transfer booking", async () => {
    const fetchInquiry = vi.fn<typeof fetch>().mockResolvedValueOnce(Response.json({ ok: true }));
    vi.stubGlobal("fetch", fetchInquiry);
    const futureDate = new Date(Date.now() + 86_400_000 * 3).toISOString().slice(0, 10);

    const view = render(<HeroTransferForm />);

    setFieldValue(view.getByLabelText(/pickup location/i), "Marrakech Menara Airport (RAK)");
    setFieldValue(view.getByLabelText(/destination/i), "La Mamounia Hotel");
    setFieldValue(view.getByLabelText(/pickup date/i), futureDate);
    setFieldValue(view.getByLabelText(/pickup time/i), "14:30");
    setFieldValue(view.getByLabelText(/number of passengers/i), "4");
    setFieldValue(view.getByLabelText(/vehicle selection/i), "Toyota Prado TX");

    act(() => {
      view.getByRole("button", { name: /book now/i }).click();
    });

    expect(view.getByLabelText(/full name/i)).toBeInTheDocument();

    setFieldValue(view.getByLabelText(/full name/i), "Amina El Fassi");
    setFieldValue(view.getByLabelText(/email/i), "amina@example.com");
    setFieldValue(view.getByLabelText(/phone/i), "+212 600 123456");

    await act(async () => {
      view.getByRole("button", { name: /confirm booking/i }).click();
      await vi.dynamicImportSettled();
    });

    expect(view.getByText(/your transfer request has been sent/i)).toBeInTheDocument();
    expect(fetchInquiry).toHaveBeenCalledExactlyOnceWith("/api/inquiries", expect.objectContaining({
      method: "POST",
    }));
    expect(JSON.parse(String(fetchInquiry.mock.calls[0]?.[1]?.body))).toEqual({
      type: "booking",
      data: expect.objectContaining({
        kind: "transfer",
        pickup: "Marrakech Menara Airport (RAK)",
        dropoff: "La Mamounia Hotel",
        travelDate: futureDate,
        adults: 4,
        fullName: "Amina El Fassi",
        email: "amina@example.com",
        phone: "+212 600 123456",
        details: {
          pickupTime: "14:30",
          vehicle: "Toyota Prado TX",
          passengers: "4",
        },
      }),
    });
  });
});
