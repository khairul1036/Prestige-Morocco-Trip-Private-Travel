import { act } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
  RouterProvider,
} from "@tanstack/react-router";
import { cleanup, render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { BookingWizard } from "@/components/site/BookingWizard";
import * as inquiries from "@/lib/inquiries.functions";

vi.mock("@/lib/inquiries.functions", () => ({
  submitBooking: vi.fn(),
  submitContact: vi.fn(),
}));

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

function renderWithRouter(initialService?: string) {
  const rootRoute = createRootRoute();
  const indexRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/",
    component: () => <BookingWizard initialService={initialService} />,
  });
  const router = createRouter({
    routeTree: rootRoute.addChildren([indexRoute]),
    history: createMemoryHistory({ initialEntries: ["/"] }),
  });
  const qc = new QueryClient({ defaultOptions: { mutations: { retry: false } } });
  return render(
    <QueryClientProvider client={qc}>
      <RouterProvider router={router} />
    </QueryClientProvider>,
  );
}

describe("BookingWizard", () => {
  afterEach(() => {
    cleanup();
  });

  it("completes all 4 steps and submits booking", async () => {
    const mockSubmit = vi.mocked(inquiries.submitBooking).mockResolvedValueOnce({ ok: true });
    const futureDate = new Date(Date.now() + 86_400_000 * 3).toISOString().slice(0, 10);

    const view = renderWithRouter("berber-villages-and-waterfalls-from-casablanca");

    const dateInput = await view.findByLabelText(/preferred travel date/i);
    setFieldValue(dateInput, futureDate);

    act(() => {
      view.getByRole("button", { name: /continue/i }).click();
    });

    setFieldValue(view.getByLabelText(/full name/i), "John Doe");
    setFieldValue(view.getByLabelText(/email address/i), "john@example.com");
    setFieldValue(view.getByLabelText(/phone number/i), "+212 600 123456");

    act(() => {
      view.getByRole("button", { name: /continue/i }).click();
    });

    expect(view.getByText(/booking summary/i)).toBeInTheDocument();

    await act(async () => {
      view.getByRole("button", { name: /send booking request/i }).click();
    });

    await vi.waitFor(() => {
      expect(mockSubmit).toHaveBeenCalledTimes(1);
    });

    expect(await view.findByText(/your booking request has been sent/i)).toBeInTheDocument();
  });
});
