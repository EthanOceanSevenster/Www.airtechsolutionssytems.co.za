import type { Metadata } from "next";
import { PageHeader } from "@/components/ui";
import { ServicesGrid, Process, Brands, Advantages, CtaBanner } from "@/components/sections";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Aircon installation, service, repair, regas, cold rooms, server-room cooling and ventilation across Cape Town.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        label="Our Services"
        title="Everything to keep you cool"
        subtitle="We install, service, repair and supply air conditioning and refrigeration of every kind — for all makes and models."
      />
      <ServicesGrid />
      <Process gray />
      <Brands />
      <Advantages />
      <CtaBanner />
    </>
  );
}
