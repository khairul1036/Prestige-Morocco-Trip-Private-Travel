import { PageHero } from "./PageHero";
import { BookingWizard } from "./BookingWizard";
import { SERVICE_OPTIONS } from "@/lib/booking-options";

type Props = {
  title: string;
  /** Show only one group of the list, as on the original per-category reservation pages. */
  group?: string;
  service?: string | undefined;
  date?: string | undefined;
  adults?: number | undefined;
};

export function BookingPage({ title, group, service, date, adults }: Props) {
  const options = group ? SERVICE_OPTIONS.filter((o) => o.group === group) : SERVICE_OPTIONS;
  return (
    <>
      <PageHero compact title={title} crumbs={[{ label: title }]} />
      <section className="container-site max-w-4xl py-14 lg:py-16">
        <BookingWizard options={options} initialService={service} initialDate={date} initialAdults={adults} />
      </section>
    </>
  );
}
