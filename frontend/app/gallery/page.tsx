import type { Metadata } from "next";
import Gallery from "@/components/Gallery";
import { PageHeader } from "@/components/ui";
import { CtaBanner } from "@/components/sections";
import { GALLERY } from "@/lib/content";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Photos of real AirTech aircon and refrigeration installations across Cape Town.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHeader
        label="Our Work"
        title="Recent installations & jobs"
        subtitle="Real AirTech work across Cape Town — tap any photo to view it larger."
      />
      <section className="bg-white px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <Gallery items={GALLERY} filters />
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
