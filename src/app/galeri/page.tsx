import { galleryManifest } from "@/data/gallery-manifest";

export const metadata = {
  title: "Galeri",
  description: "Foto dan karya pribadi KhonsuGod.",
};

export default function GalleryPage() {
  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-16 sm:px-6">
      <h1 className="font-display text-4xl sm:text-5xl">Galeri</h1>
      <p className="mt-2 text-sm text-ash">
        Foto dan karya pribadi — masonry CSS columns, tanpa JS di klien.
      </p>

      <div className="mt-10 gap-4 [column-count:1] sm:[column-count:2] lg:[column-count:3]">
        {galleryManifest.map((item, index) => (
          <figure
            key={item.id}
            className="mb-4 break-inside-avoid overflow-hidden border border-graphite"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={item.src}
              alt={`Foto atau karya pribadi KhonsuGod — ${item.sourceFile}`}
              width={item.width}
              height={item.height}
              loading={index < 3 ? "eager" : "lazy"}
              decoding="async"
              className="block h-auto w-full"
            />
          </figure>
        ))}
      </div>
    </main>
  );
}
