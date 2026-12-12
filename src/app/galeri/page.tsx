import { galleryManifest } from "@/data/gallery-manifest";
import { ScrollReveal } from "@/components/scroll-reveal";

export const metadata = {
  title: "Galeri",
  description: "Foto dan karya pribadi KhonsuGod.",
};

export default function GalleryPage() {
  return (
    <main className="mx-auto w-full max-w-5xl px-5 py-16 sm:px-6">
      <ScrollReveal>
        <header>
          <h1 className="font-display text-4xl sm:text-5xl">Galeri</h1>
          <p className="mt-2 text-sm text-ash">Foto dan karya pribadi.</p>
        </header>
      </ScrollReveal>

      <div className="desk mt-12">
        {galleryManifest.map((item, index) => (
          <ScrollReveal key={item.id} delay={(index % 3) * 90}>
            <figure className="desk-item">
              <div className="print">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.src}
                  alt={`Foto atau karya pribadi KhonsuGod — ${item.sourceFile}`}
                  width={item.width}
                  height={item.height}
                  loading={index < 3 ? "eager" : "lazy"}
                  decoding="async"
                />
              </div>
            </figure>
          </ScrollReveal>
        ))}
      </div>
    </main>
  );
}
